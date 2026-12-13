# Copyright (c) 2024, Lavaloon and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document


class ZATCAIntegrationLog(Document):
    # begin: auto-generated types
    # This code is auto-generated. Do not modify anything in this block.

    from typing import TYPE_CHECKING

    if TYPE_CHECKING:
        from frappe.types import DF

        e_invoice_file: DF.Attach | None
        fatoora_server: DF.Data | None
        invoice_additional_fields_reference: DF.Link
        invoice_doctype: DF.Literal['Sales Invoice', 'POS Invoice', 'Payment Entry']
        invoice_hash: DF.Data | None
        invoice_reference: DF.DynamicLink
        invoice_uuid: DF.Data | None
        status: DF.Literal[
            '',
            'Pending',
            'Resend',
            'Accepted with warnings',
            'Accepted',
            'Rejected',
            'Clearance switched off',
            'Duplicate',
        ]
        zatca_http_status_code: DF.Int
        zatca_message: DF.LongText | None
        zatca_status: DF.Data | None
    # end: auto-generated types
    pass

    def validate(self):
        # ROCA (G5): a log's identity fields make it a recorded ZATCA answer that `submit_to_zatca` applies without
        # sending. Only ksa_compliance writes answers (the durable journal inserts directly; its in-transaction
        # fallback sets this flag). A log created or changed any other way (form, REST, Data Import) never counts.
        if not self.flags.roca_answer:
            self.invoice_uuid = self.invoice_hash = self.fatoora_server = None

    def autoname(self):
        count = len(frappe.get_all(self.doctype, {'invoice_reference': self.invoice_reference}, pluck='name'))
        self.name = f'log-{self.invoice_reference}-{count + 1}'
