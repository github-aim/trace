# LLM_output/parse_trace.py

import json
import re
from pathlib import Path


BASE_DIR = Path(__file__).parent

INPUT_PATH = BASE_DIR / "extension.trace.ts"
OUTPUT_PATH = BASE_DIR / "extension.trace.json"


TRACE_RE = re.compile(
    r"^\s*//\s*TRACE:\s*line=(?P<line>[^;]+);\s*scope=(?P<scope>[^;]+);\s*block=(?P<block>.+?)\s*$"
)

PURPOSE_RE = re.compile(
    r'^\s*//\s*PURPOSE:\s*'
    r'rank=(?P<rank>[^;]+);\s*'
    r'type=(?P<type>[^;]+);\s*'
    r'defines=\[(?P<defines>[^\]]*)\];\s*'
    r'uses=\[(?P<uses>[^\]]*)\];\s*'
    r'calls=\[(?P<calls>[^\]]*)\];\s*'
    r'controls=\[(?P<controls>[^\]]*)\];\s*'
    r'notes="(?P<notes>.*)"\s*$'
)


def parse_list(value: str) -> list[str]:
    value = value.strip()

    if not value:
        return []

    return [item.strip() for item in value.split(",") if item.strip()]


def parse_trace_file(path: Path) -> dict:
    if not path.exists():
        raise FileNotFoundError(f"Input file not found: {path}")

    lines = path.read_text(encoding="utf-8").splitlines()

    parsed_lines = []
    pending_trace = None
    pending_purposes = []

    for raw_line in lines:
        trace_match = TRACE_RE.match(raw_line)

        if trace_match:
            pending_trace = {
                "line_id": trace_match.group("line").strip(),
                "scope": trace_match.group("scope").strip(),
                "block": trace_match.group("block").strip(),
            }
            pending_purposes = []
            continue

        purpose_match = PURPOSE_RE.match(raw_line)

        if purpose_match:
            pending_purposes.append(
                {
                    "rank": purpose_match.group("rank").strip(),
                    "type": purpose_match.group("type").strip(),
                    "defines": parse_list(purpose_match.group("defines")),
                    "uses": parse_list(purpose_match.group("uses")),
                    "calls": parse_list(purpose_match.group("calls")),
                    "controls": parse_list(purpose_match.group("controls")),
                    "notes": purpose_match.group("notes").strip(),
                }
            )
            continue

        if pending_trace is not None:
            parsed_lines.append(
                {
                    **pending_trace,
                    "purposes": pending_purposes,
                    "code": raw_line,
                }
            )

            pending_trace = None
            pending_purposes = []

    return {
        "file": INPUT_PATH.name,
        "source_path": str(INPUT_PATH),
        "line_count": len(parsed_lines),
        "lines": parsed_lines,
    }


def main() -> None:
    result = parse_trace_file(INPUT_PATH)

    OUTPUT_PATH.write_text(
        json.dumps(result, indent=2),
        encoding="utf-8",
    )

    print(f"Wrote {OUTPUT_PATH}")
    print(f"Parsed {result['line_count']} traced code lines")


if __name__ == "__main__":
    main()