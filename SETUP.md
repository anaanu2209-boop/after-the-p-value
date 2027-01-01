# Signals under scrutiny · A guided experiment

**One analysis finds 1,921 signals. Another summary of the same measurements reports zero discoveries. Can both statements be accurate?**

Imagine checking thousands of claims separately. Some look unusual by chance. A raw screen asks whether a single result crosses a threshold. A multiple-testing rule asks how much confidence to place in a collection selected from thousands. A third question is whether the same results survive when one person is left out.

## Get it running

For [guided agent setup](#agent-instructions), open the repository locally and send **`setup`** in chat. You can also use the terminal instructions below.

1. Install [Docker Desktop](https://docs.docker.com/get-docker/) for macOS, Windows or Linux if needed. Open it and wait for the engine to start. A local Linux Docker Engine with the [Compose plugin](https://docs.docker.com/compose/install/) also works. Use Linux containers. Check `docker info` and `docker compose version`. In an agent session, reply **Docker is ready** when prompted.
2. In a terminal at the root of this clone, run `python3 tools/setup.py` with Python 3.9 or newer. On Windows use `py -3 tools/setup.py`. The helper uses the standard library. The first Docker build needs network access to fetch the base image and packages. The study data are already here.
3. Open [the working experiment](http://127.0.0.1:8777/signals/poc) on the machine running Docker. The helper prints the active links. It checks the service, eight routes, browser assets, in-container unit tests and 3 numerical or categorical examples. The checks verify reproducibility of this snapshot. They cannot validate the scientific hypothesis.

**Docker-only route.** If host Python is unavailable, check that Docker uses a local context and port 8777 is free. Run these commands from this repository. The [Compose startup command](https://docs.docker.com/reference/cli/docker/compose/up/) waits for the health check.

```sh
docker compose up --build -d --wait
docker compose exec -T app python -m unittest -v
```

Confirm [health](http://127.0.0.1:8777/health) returns `{"ok":true}`, inspect the [default JSON](http://127.0.0.1:8777/api/signals) and run the comparisons below in your browser. Use `docker compose down` in this folder to stop this default instance.

## Your first experiment

Each heading opens a reproducible configuration. Predict the change before following the next link. Values below describe the bundled pilot. If your results differ, record the commit and settings before drawing a conclusion.

### 1. [Paired contrasts](http://127.0.0.1:8777/signals/poc)

Keep **Paired**, **5%** and **None**. Compare 1,921 raw screens with zero Benjamini–Hochberg (BH) and zero Bonferroni discoveries. Of the raw screens, 797 retain direction and pass the filters in every single-person deletion. Switch between **Volcano density** and **P-value histogram**.

### 2. [Period sensitivity](http://127.0.0.1:8777/signals/poc?model=period)

Change **Analysis** to **Period sensitivity**. Raw screens rise to 3,159. BH discoveries remain zero. The smallest adjusted p-value moves from about 0.091 to 0.181. This is a sensitivity check with provisional period coding.

### 3. [Effect threshold of 0.25](http://127.0.0.1:8777/signals/poc?cutoff=0.25)

Reset and choose **0.25** for **Minimum |difference|**. Now 104 raw results pass both screens, of which 17 are retained in every deletion. The effect threshold changes the selection question. It does not provide independent replication.

### Make the comparison reproducible

Use **View** to change the chart and the slider to inspect one position at a time. **Download results** saves JSON with parameters. **Export rows · CSV** saves the tabular observations for that run. Save the two results separately. Copy the experiment URL to preserve the analysis settings, then choose **Reset**. Local links work on a machine running this project at the specified port.

## Under the hood

### Count people before counting measurements

The public GSE27386 white-adipose matrix has 33 arrays. Eleven people contribute one fish-oil and one placebo observation each to the comparison. The third arm is excluded. Each of 54,675 probe sets is a measurement feature. Probe sets can overlap genes. The independent participant count is eleven.

For each probe set the paired analysis regresses the within-person difference on an intercept with ten residual degrees of freedom. The sensitivity model adds differences in two proposed period indicators, leaving eight residual degrees of freedom. Their interpretation requires protocol confirmation. Carryover remains unresolved. The displayed difference is on the processed RMA scale.

### Separate error control, effect size and stability

BH orders p-values and finds the largest rank i satisfying p(i) ≤ iα/m for m tests. Bonferroni compares each p-value with α/m. Both corrections use the full family before effect filtering. Further selecting a subset can change its error properties. No discovery at 5% cannot establish that every effect is zero.

The eleven deletion fits overlap heavily. Stable signs can accompany unstable selections and cannot substitute for another trial. Each volcano tile counts probe sets rather than individuals. Extreme values are pooled at the edges.

### Follow a setting through the code

The controls in [public/app.js](public/app.js) call [server.py](server.py) with a limited set of parameters. [lab.py](lab.py) validates the choices, computes the response and returns data for the dashboard. `nutrition/expression.py` computes aggregate results offline. `nutrition/check.R` provides an independent regression check. Python’s `signals` in `lab.py` reads `data/expression.json` and selects a saved model, error threshold and cutoff. The browser receives summary counts and bins. Setup requires no participant-level download.

Read the [data notes](data/README.md), [analysis tests](test_project.py) and [replication instructions](README.md#reproduce-the-analysis) before changing the study. For a small first contribution, make a test that predicts one of the comparisons above before adding a new scenario. Keep the shipped data intact and rerun the tests. Use a separate copy for any offline regeneration.

## What would change the conclusion?

An MSc could randomize analysts to a raw-count report or a display that also reports pairing, multiplicity and deletion stability. Prespecify a reduction of ten percentage points in unsupported replication claims with at most 10% more median review time. Use independent trials and blinded scoring. Missing either target challenges the interface. A PhD could study calibration across small crossover trials and platforms.

## Read the evidence

- **S1** · NCBI GEO · GSE27386. [Fish oil and placebo · human white adipose tissue](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE27386). The series matrix is adipose tissue. The umbrella study mentions additional tissues.
- **S2** · Benjamini & Hochberg · 1995. [Controlling the False Discovery Rate](https://doi.org/10.1111/j.2517-6161.1995.tb02031.x). Multiple testing procedure and assumptions.
- **S4** · Wellek & Blettner · 2012. [On the proper use of the crossover design in clinical trials](https://pubmed.ncbi.nlm.nih.gov/22567063/). Period and carryover considerations.

The [full research record](RESEARCH.md) covers the evidence review, assumptions, proposed thesis and references. [HANDOFF.md](HANDOFF.md) records decisions and open questions. From the running application use [Idea](http://127.0.0.1:8777/signals/idea), [Working POC](http://127.0.0.1:8777/signals/poc), [Thesis proposal](http://127.0.0.1:8777/signals/thesis), [References](http://127.0.0.1:8777/signals/references), [Knowledge](http://127.0.0.1:8777/signals/knowledge), [Future work](http://127.0.0.1:8777/signals/future) and the [Knowledge map](http://127.0.0.1:8777/map). Use **Print / save PDF** on a reading page to take a section offline.

## Return tomorrow or troubleshoot

| Goal | Command |
| --- | --- |
| Check prerequisites | `python3 tools/setup.py --check` |
| Start or rebuild | `python3 tools/setup.py` |
| Test a running instance | `python3 tools/setup.py --verify` |
| Stop this instance | `python3 tools/setup.py --stop` |
| Test the guide without Docker | `python3 -m unittest tools.test_setup -v` |

If a different checkout or program owns the default port, leave it running. Use `python3 tools/setup.py --port 18777` and open [this alternate link](http://127.0.0.1:18777/signals/poc). Substitute 18777 for 8777 in the other URLs and include `--port 18777` on subsequent commands, including `--stop`. This gives the second checkout its own Compose project.

If Docker is unreachable, check `docker context show` and `docker info` in your terminal. A sandbox denial can require local tool approval even with Docker running. A permissions issue on a managed computer may require its administrator. Keep credentials private. For a default-port startup failure inspect `docker compose ps` and `docker compose logs --tail 60 app`. For an alternate port use the same project name with the suffix, for example `docker compose -p anushka-007-signals-p18777 logs --tail 60 app`. Verify network access if the image build cannot pull packages. Avoid deleting unrelated images or containers.

## Agent instructions

Open the folder containing `compose.yaml` as a local project. Send **`setup`** as your entire chat message. Each entry below points to the same [shared instructions](AGENTS.md). This guide supplies the project-specific commands, example results and research interpretation.

| Client | Project file | How it reaches the guide |
| --- | --- | --- |
| Codex | [AGENTS.md](AGENTS.md) | Reads the project instructions directly |
| [Claude Code](https://code.claude.com/docs/en/memory) | [CLAUDE.md](CLAUDE.md) | Imports the shared instructions with `@AGENTS.md` |
| [Gemini CLI](https://geminicli.com/docs/cli/gemini-md/) | [GEMINI.md](GEMINI.md) | Imports the shared instructions with `@./AGENTS.md` |
| [Cursor](https://cursor.com/docs/context/rules) | [setup.mdc](.cursor/rules/setup.mdc) | An always-applied project rule recognises the chat request |
| [GitHub Copilot](https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions) | [copilot-instructions.md](.github/copilot-instructions.md) | Repository instructions direct an agent to this guide |

For optional [model and effort routing](README.md#choose-a-model-and-effort-for-each-task), send `router on` before your next task and `router off` when finished. Keep the hidden `.agents`, `.codex`, `.cursor` and `.github` directories when moving the project.

Start a fresh session after updating. If automatic instructions are disabled or the shortcut is missed, paste this request.

> Read AGENTS.md and follow SETUP.md for this project. Explain the research, check Docker, start and test the app, then give me the local URL and walk me through the examples.

If asked to install or start Docker, do so on the computer that will run the app and reply **Docker is ready** in the same chat. A remote session's loopback address belongs to that remote environment. For a local launch without agent access, follow the [manual quick start](README.md#manual-quick-start).
