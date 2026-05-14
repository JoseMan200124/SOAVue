(function(NS){
    var storage = window.SOA_VUE.services.storage;
    var util = window.SOA_VUE.services.util;

    var OrderService = {
        buy: function(opts){
            var plans = storage.get('plans', []);
            var plan = plans.find(function(p){ return p.id===opts.planId && p.active; });
            if(!plan) throw new Error('Plan no disponible.');
            var code = window.SOA_VUE.services.code.generate({planId:opts.planId, userId:opts.userId});
            var orders = storage.get('orders', []);
            var order = {
                id: util.uid(),
                userId: opts.userId,
                planId: opts.planId,
                planSnapshot: {
                    title: plan.title,
                    price: plan.price,
                    durationMonths: plan.durationMonths,
                    features: plan.features
                },
                code: code,
                status: 'active',
                createdAt: util.nowISO()
            };
            orders.push(order); storage.set('orders', orders);
            return order;
        },
        listByUser: function(userId){
            var orders = storage.get('orders', []);
            return orders.filter(function(o){ return o.userId===userId; })
                .sort(function(a,b){ return b.createdAt.localeCompare(a.createdAt); });
        }
    };

    NS.order = OrderService;
})(window.SOA_VUE.ns('services'));
