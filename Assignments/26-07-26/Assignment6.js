const fields = [
  { name: "email", value: "a@b.com", valid: true },
  { name: "age", value: 0, valid: true },
  { name: "password", value: "", valid: false },
];

const canSubmit = fields.every(({ valid }) => valid);
const hasErrors = fields.some(({ valid }) => !valid);
const firstInvalid = fields.find(({ valid }) => !valid);

const { name: firstInvalidName } = fields.find(({ valid }) => !valid) || {};

const summary = {
  canSubmit: fields.every(({ valid }) => valid),
  invalidFieldNames: fields
    .filter(({ valid }) => !valid)
    .map(({ name }) => name),
};

console.log(summary);
