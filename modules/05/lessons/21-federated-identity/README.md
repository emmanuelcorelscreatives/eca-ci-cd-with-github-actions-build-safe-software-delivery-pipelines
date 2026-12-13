# 21. Federated identity

[Course index](../../../../README.md)

## Learning objective

Describe and test a scoped short-lived credential path for a supported training target.

## Materials

- [oidc-claims-workflow.yml](resources/01-oidc-claims-workflow.yml) — Request a GitHub OIDC token safely and print only the claims needed to build an exact AWS trust policy.
- [aws-trust-policy.json](resources/02-aws-trust-policy.json) — Restrict the AWS training role to the exact GitHub audience and subject observed in the claims workflow.
- [federated-identity-workflow.yml](resources/03-federated-identity-workflow.yml) — Exchange the GitHub identity token for a fifteen-minute AWS role session and verify the assumed identity.
- [federated-identity-test-checklist.txt](resources/04-federated-identity-test-checklist.txt) — Record the positive and negative evidence that the credential path is short-lived and narrowly scoped.

## Check your understanding

A supported target can receive narrowly scoped, short-lived access.

## Next lesson

Next, keep unreviewed contributions away from privileged execution.
