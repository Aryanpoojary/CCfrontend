import { db, respond } from "./db";
import { uid } from "../utils/helpers";

const QUICK = [300, 600];

function crud(collection, prefix, onRename) {
  return {
    list: () => respond(() => db[collection]),
    save: (item) =>
      respond(() => {
        const name = item.name.trim();
        if (db[collection].some((x) => x.name.toLowerCase() === name.toLowerCase() && x.id !== item.id)) {
          throw new Error(`"${name}" already exists`);
        }
        if (item.id) {
          const previous = db[collection].find((x) => x.id === item.id);
          if (previous && previous.name !== name) onRename?.(previous.name, name);
          db[collection] = db[collection].map((x) => (x.id === item.id ? { ...x, ...item, name } : x));
          return db[collection].find((x) => x.id === item.id);
        }
        const created = { ...item, name, id: uid(prefix) };
        db[collection].push(created);
        return created;
      }, QUICK),
    remove: (id) =>
      respond(() => {
        db[collection] = db[collection].filter((x) => x.id !== id);
        return true;
      }, QUICK),
  };
}

export const getCategoryNames = () => db.categories.map((c) => c.name);

export const settingsService = {
  departments: crud("departments", "DEP"),
  categories: crud("categories", "CAT", (from, to) => {
    db.complaints.forEach((c) => {
      if (c.category === from) c.category = to;
    });
  }),
  saveProfile: (profile) => respond(() => profile, QUICK),
};
