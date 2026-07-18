const express = require('express');
const cors    = require('cors');

require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Routes
app.use('/api/plants',     require('./routes/plants'));
app.use('/api/categories', require('./routes/categories'));
app.use('/api/customers',  require('./routes/customers'));
app.use('/api/suppliers',  require('./routes/suppliers'));
app.use('/api/employees',  require('./routes/employees'));
app.use('/api/orders',     require('./routes/orders'));
app.use('/api/invoices',   require('./routes/invoices'));

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});