const bcrypt = require('bcrypt');
const { insertAdmin } = require('../utils/adminDb');

async function createAdmin(email, password) {
  const hash = await bcrypt.hash(password, 12);
  const id = await insertAdmin(email, hash);
  console.log('Admin created with ID:', id, 'email:', email);
}

const [email, password] = process.argv.slice(2);
if (!email || !password) {
  console.log('Usage: node scripts/createAdmin.js admin@example.com password123');
  process.exit(1);
}

createAdmin(email, password)
  .then(() => process.exit(0))
  .catch(err => {
    console.error('Error creating admin:', err.message);
    process.exit(1);
  });