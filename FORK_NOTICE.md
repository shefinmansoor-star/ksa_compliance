# Modified version of ksa_compliance

The release branch `roca/0.63.1` and the review branches made from it are a **modified version** of [LavaLoon's ksa_compliance](https://github.com/lavaloon-eg/ksa_compliance),
licensed under the GNU Affero General Public License v3 (see `LICENSE`). All upstream copyright and licence notices are retained.

**Base:** upstream release 0.63.1, commit `bf1ee1b`.

**Modified on 2026-12-03, published 2026-12-12.** One commit with four corrective fixes:

1. `output_models/e_invoice_output_model.py`: the date of supply (KSA-5) of standard invoices is taken from the field named by
   the hook `zatca_supply_date_field` (as proposed in upstream PR #401), otherwise the posting date. It is never the payment
   due date.
2. `hooks.py`: the desk icon path no longer repeats `/assets/`.
3. `public/js/customer.js`: opening a customer no longer adds empty ID rows. IDs are added with an "Add ID" button.
4. `public/js/sales_invoice.js`: no ZATCA status request for an unsaved invoice. The same fix is in upstream `develop`
   (PR #413).

The modification is intended to be temporary. This branch is replaced by an upstream release as soon as these fixes are
released upstream.

**Source:** the complete corresponding source of this version is this repository and branch.

## Review branch `fix/g5-durable-answers` (modified 2026-12-13; NOT a release)

Made from `roca/0.63.1`. It is for review only. `roca/0.63.1` is unchanged, and this branch is not installed in production.

Modified files:

1. `ksa_compliance/doctype/sales_invoice_additional_fields/sales_invoice_additional_fields.py`. The handling of ZATCA's answers changes as follows:
   - Each answer is written to the Integration Log on a separate database connection and committed at once. If the transaction that applies the answer is lost, the answer is kept.
   - A later attempt applies a kept final answer instead of sending the invoice again.
   - An answer applies only to the signed invoice it answered: same record, invoice UUID, invoice hash and ZATCA environment.
   - Compliance checks keep their answers in their own, rolled-back transaction.
2. `ksa_compliance/doctype/zatca_integration_log/` (`zatca_integration_log.json` and `.py`):
   - Three read-only fields: `invoice_uuid`, `invoice_hash` and `fatoora_server`. They identify the signed invoice an answer belongs to and the environment that gave it.
   - The fields are cleared on any log that ksa_compliance did not write itself, for example from a form, REST or Data Import.
   - Installing this branch needs `bench migrate`. Until then, invoices are sent as upstream does.

