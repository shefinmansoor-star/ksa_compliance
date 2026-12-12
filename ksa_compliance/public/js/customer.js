frappe.ui.form.on("Customer", {
  setup: function(frm){
    // Workaround for a change introduced in frappe v15.38.0: https://github.com/frappe/frappe/issues/27430
    if (frm.is_dialog) return;

    frm.set_df_property('custom_additional_ids', 'cannot_delete_rows', 1);
    frm.set_df_property('custom_additional_ids', 'cannot_add_rows', 1);
  },
  refresh: function (frm) {
    // A row is added when there is a number to enter: opening a customer must not change it.
    const field = frm.fields_dict.custom_additional_ids;
    if (frm.is_dialog || !field || !field.grid || !frm.perm[0]?.write) return;
    field.grid.add_custom_button(__("Add ID"), () => ask_customer_id(frm));
  },
});

function ask_customer_id(frm) {
  const types = [
    ["CRN", "Commercial Registration Number"],
    ["TIN", "Tax Identification Number"],
    ["700", "700 Number"],
    ["NAT", "National ID"],
    ["IQA", "Iqama"],
    ["GCC", "GCC ID"],
    ["PAS", "Passport ID"],
    ["MOM", "MOMRAH License"],
    ["MLS", "MHRSD License"],
    ["SAG", "MISA License"],
    ["OTH", "Other ID"],
  ];
  const options = types.map(([value, label]) => ({ value, label: __(label) }));
  frappe.prompt(
    [
      { fieldname: "code", label: __("Type"), fieldtype: "Select", reqd: 1, default: "CRN", options },
      { fieldname: "value", label: __("Number"), fieldtype: "Data", reqd: 1 },
    ],
    ({ code, value }) => {
      let row = (frm.doc.custom_additional_ids || []).find((r) => r.type_code === code);
      if (!row) {
        row = frm.add_child("custom_additional_ids", {
          type_name: types.find((type) => type[0] === code)[1],
          type_code: code,
        });
      }
      frappe.model.set_value(row.doctype, row.name, "value", value);
      frm.refresh_field("custom_additional_ids");
    },
    __("Add ID")
  );
}
