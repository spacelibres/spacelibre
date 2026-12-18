"""Run from repository root with Python and sgp4==2.25."""
import json
from pathlib import Path
from sgp4.api import Satrec, WGS72

source = "https://github.com/esa/dSGP4/blob/9be7f038c7b8ab287aaf87b4c6c1fdae1f4f6f54/tests/test_sgp4.py#L124-L126"
tle = [
    "1 34427U 93036RU  22068.94647328  .00008100  00000-0  11455-2 0  9999",
    "2 34427  74.0145 306.8269 0033346  13.0723 347.1308 14.76870515693886",
]
sat = Satrec.twoline2rv(*tle, WGS72)
samples = []
for minutes in [0, 30, 60, 90]:
    error, position, velocity = sat.sgp4_tsince(minutes)
    if error:
        raise ValueError(error)
    samples.append(dict(minutes=minutes, position_km=position))
data = dict(source=source, target="COSMOS 2251 DEB", tle=tle,
            reference="Python sgp4 2.25 / WGS72 / TEME", samples=samples)
Path("orbit.json").write_text(json.dumps(data, indent=2)+"\n", encoding="utf8")

