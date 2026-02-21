const path = require('path');
const fs = require('fs');

const dataPath = path.join(__dirname, '../data/clients.json');

function loadClients() {
    const rawData = fs.readFileSync(dataPath, 'utf8');
    return JSON.parse(rawData);
}

function getClientById(id) {
    const data = loadClients();
    return data.clients.find(client => client.id === parseInt(id));
}

function calculateStats() {
    const data = loadClients();
    const clients = data.clients;

    return {
        totalClients: clients.length,
        premiumClients: clients.filter(c => c.classification === 'Premium' || c.classification === 'VIP').length,
        complianceCurrent: clients.filter(c => c.complianceStatus === 'Current').length,
        reviewPending: clients.filter(c => c.complianceStatus === 'Review Pending').length
    };
}

exports.getHome = (req, res) => {
    const data = loadClients();
    const stats = calculateStats();
    const recentClients = data.clients.slice(0, 4);

    res.render('pages/home', {
        title: 'Dashboard',
        currentPage: 'home',
        stats,
        recentClients
    });
};

exports.getAllClients = (req, res) => {
    const data = loadClients();
    const clients = data.clients;

    res.render('pages/clients', {
        title: 'Client Directory',
        currentPage: 'clients',
        clients
    });
};

exports.getClientById = (req, res) => {
    const client = getClientById(req.params.id);

    if (!client) {
        return res.status(404).send('Client not found');
    }

    res.render('pages/clientDetails', {
        title: `${client.firstName} ${client.lastName}`,
        currentPage: 'clients',
        client
    });
};
