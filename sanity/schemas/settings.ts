// sanity/schemas/settings.ts
export const settingsSchema = {
  name: 'settings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    { name: 'name', title: 'Company Name', type: 'string' },
    { name: 'tagline', title: 'Tagline', type: 'string' },
    { name: 'address', title: 'Address', type: 'string' },
    { name: 'phone', title: 'Phone', type: 'string' },
    { name: 'whatsapp', title: 'WhatsApp', type: 'string' },
    { name: 'email', title: 'Email', type: 'string' },
    { name: 'hours', title: 'Business Hours', type: 'string' },
  ],
};

