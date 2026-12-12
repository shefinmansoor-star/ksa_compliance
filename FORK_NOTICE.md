# Modified version of ksa_compliance

This branch (`roca/0.63.1`) is a **modified version** of [LavaLoon's ksa_compliance](https://github.com/lavaloon-eg/ksa_compliance),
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
