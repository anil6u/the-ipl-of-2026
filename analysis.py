import os, io, zipfile, urllib.request
import pandas as pd
import matplotlib.pyplot as plt

CSV = "ipl_ballbyball.csv"

if not os.path.exists(CSV):
    print("Downloading data...")
    req = urllib.request.Request(
        "https://cricsheet.org/downloads/ipl_csv2.zip",
        headers={"User-Agent": "Mozilla/5.0"})
    z = zipfile.ZipFile(io.BytesIO(urllib.request.urlopen(req).read()))
    frames = [pd.read_csv(z.open(n)) for n in z.namelist()
              if n.endswith(".csv") and not n.endswith("_info.csv")]
    pd.concat(frames, ignore_index=True).to_csv(CSV, index=False)

df = pd.read_csv(CSV, low_memory=False)
print("Rows:", len(df))
print("Columns:", df.columns.tolist())
print("Seasons:", sorted(df["season"].astype(str).unique()))

df["total"] = df["runs_off_bat"] + df["extras"]

top_bat = df.groupby("striker")["runs_off_bat"].sum().sort_values(ascending=False).head(10)

not_bowler = ["run out", "retired hurt", "retired out", "obstructing the field"]
wk = df[df["wicket_type"].notna() & ~df["wicket_type"].isin(not_bowler)]
top_bowl = wk.groupby("bowler").size().sort_values(ascending=False).head(10)

season_runs = df.groupby(df["season"].astype(str))["total"].sum()

fig, ax = plt.subplots(1, 3, figsize=(18, 6))
top_bat.sort_values().plot.barh(ax=ax[0], color="#c8102e", title="Top 10 run scorers")
top_bowl.sort_values().plot.barh(ax=ax[1], color="#004ba0", title="Top 10 wicket takers")
season_runs.plot.bar(ax=ax[2], color="#d9a900", title="Total runs per season")
plt.tight_layout()
plt.savefig("ipl_analysis.png")
print(top_bat, top_bowl, sep="\n\n")