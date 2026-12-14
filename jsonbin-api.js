// ============================================
// JSONBin API — подключение к новому аккаунту
// ============================================

const JSONBIN_CONFIG = {
    BIN_ID: '6b2045839ae09061bbaf4421',
    MASTER_KEY: '$2a$10$3EFkWbqSObYXUyZhubhjBO7XZZFlXeKIXTvz4H4Pr9BdaMpS/XbW2',
    BASE_URL: 'https://api.jsonbin.io/v3/b'
};

const JSONBinAPI = {

    async getData() {
        try {
            const response = await fetch(`${JSONBIN_CONFIG.BASE_URL}/${JSONBIN_CONFIG.BIN_ID}/latest`, {
                method: 'GET',
                headers: {
                    'X-Master-Key': JSONBIN_CONFIG.MASTER_KEY,
                    'X-Bin-Meta': 'false'
                }
            });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            return await response.json();
        } catch (error) {
            console.error('❌ JSONBin getData:', error);
            return null;
        }
    },

    async updateData(data) {
        try {
            const response = await fetch(`${JSONBIN_CONFIG.BASE_URL}/${JSONBIN_CONFIG.BIN_ID}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Master-Key': JSONBIN_CONFIG.MASTER_KEY
                },
                body: JSON.stringify(data)
            });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            return await response.json();
        } catch (error) {
            console.error('❌ JSONBin updateData:', error);
            return null;
        }
    },

    async syncAll(products, users, orders, partners, notifications) {
        const data = {
            products: products || [],
            users: users || [],
            orders: orders || [],
            partners: partners || [],
            notifications: notifications || []
        };
        return await this.updateData(data);
    },

    async syncProducts(products) {
        const data = (await this.getData()) || {};
        data.products = products || [];
        return await this.updateData(data);
    },

    async syncUsers(users) {
        const data = (await this.getData()) || {};
        data.users = users || [];
        return await this.updateData(data);
    },

    async syncOrders(orders) {
        const data = (await this.getData()) || {};
        data.orders = orders || [];
        return await this.updateData(data);
    },

    async syncNotifications(notifications) {
        const data = (await this.getData()) || {};
        data.notifications = notifications || [];
        return await this.updateData(data);
    }
};