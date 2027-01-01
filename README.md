# Signals under scrutiny

Which conclusions survive when a small crossover study measures thousands of RNA signals at once?

**New here?** Open this clone in Codex and type **`setup`**. You’ll get an explanation in plain language, a technical research walkthrough, Docker checks and a guided experiment. For a terminal start run `python3 tools/setup.py` or follow the [step-by-step guide](SETUP.md).

**007 · nutrition-gene-stats · Exploratory pilot**

Multiplicity audit · GSE27386 · 11 paired participants

[Research and references](RESEARCH.md) · [Decisions and next steps](HANDOFF.md) · [Data provenance](data/README.md)

## Run this project

From this directory, run the following with Docker Compose v2. The first build needs the pinned base image and Python packages. The experiment runs locally from the bundled snapshot.

```sh
docker compose up --build -d --wait
docker compose exec -T app python -m unittest -v
```

Open [the idea](http://127.0.0.1:8777/signals/idea) or [the working experiment](http://127.0.0.1:8777/signals/poc). Browse [the thesis](http://127.0.0.1:8777/signals/thesis), [references](http://127.0.0.1:8777/signals/references), [methods](http://127.0.0.1:8777/signals/knowledge), [future work](http://127.0.0.1:8777/signals/future) and [knowledge map](http://127.0.0.1:8777/map). Change a control to update the URL, then export JSON or CSV. The service binds to 127.0.0.1 on port 8777. Stop this project with `docker compose down`.

## Verify and maintain

- Run `python3 -B -m unittest -v` from this directory for the standard-library tests. The image also runs the tests at build time. The target runtime is Python 3.12.
- For optional browser checks use Node 22 and Chrome. Run `npm install --ignore-scripts` followed by `npm test` with the app running. These checks exercise both viewport sizes, routing, plots, reset and downloads.
- [lab.py](lab.py) and [server.py](server.py) implement the bounded read-only API. Check [health](http://127.0.0.1:8777/health) and [default JSON](http://127.0.0.1:8777/api/signals). The UI, plots and study text live in [public/app.js](public/app.js). No separate web server or package installation is needed for the UI.
- The GitHub Actions workflow builds and tests this directory alone. Git hosting is optional. Review source terms, scientific claims and licensing before publishing. This package grants no new license to third-party data.

## Reproduce the analysis

Use a disposable copy for regeneration. The scripts can replace the supplied results. Preserve the starting snapshot and record software versions, seeds and differences before adopting a new dataset.

Install `nutrition/requirements.txt` in a Python 3.12 virtual environment. Run `python nutrition/expression.py` for a fresh public GEO download, or use the two local-file commands in the data notes for independent Python and R checks. Keep source files outside the repository and publish only reviewed aggregate outputs.
