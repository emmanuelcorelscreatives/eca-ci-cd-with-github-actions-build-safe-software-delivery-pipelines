# 29. Artifact identity

[Course index](../../../../README.md)

## Learning objective

Verify staging and production-like promotion reference the same stored build.

## Materials

- [Artifact identity check workflow](resources/01-Artifact-identity-check-workflow.txt) — A manual, read-only check that two proposed promotion references select one tested run and one stored release file.
- [Artifact-selection commands](resources/02-Artifact-selection-commands.txt) — Find the source run’s artifact ID and archive digest without choosing an artifact by its name alone.
- [Documentation basis](resources/03-Documentation-basis.txt) — Primary documentation for the artifact fields and workflow controls used in the exercise.

## Check your understanding

Promotion now points to an identified build rather than a fresh compilation.

## Next lesson

Next, deploy that build to staging and prepare its reviewed promotion.

**Runnable companion:** [offline delivery practice](../../../../docs/OFFLINE-LAB.md). The original downloads listed on this page are reference material; local evidence is not hosted run evidence.
