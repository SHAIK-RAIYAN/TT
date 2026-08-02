"use strict";

const defaultSettings = {
  theme: "light",
  notifications: { email: true, sms: false },
};

const userPreferences = { theme: "dark", notifications: { sms: true } };

// Object.assign only does a shallow copy. so nested objects overwrite each other entirely.
const finalSettings = Object.assign({}, defaultSettings, userPreferences);
console.log(finalSettings);

const fixedSettings = Object.assign({}, defaultSettings, userPreferences, {
  notifications: {
    ...defaultSettings.notifications,
    ...userPreferences.notifications,
  },
});

console.log(fixedSettings);

Object.freeze(fixedSettings);

try {
  fixedSettings.theme = "blue";
} catch (error) {
  console.log(error.message);
}

fixedSettings.notifications.sms = false;
//  Object.freeze is shallow — it only locks thetop-level properties, not nested objects
console.log(fixedSettings.notifications);
