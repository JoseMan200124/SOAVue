(function(NS){
    var storage = window.SOA_VUE.services.storage;
    var util = window.SOA_VUE.services.util;

    var PlanService = {
        list: function(){ return storage.get('plans', []); },
        create: function(opts){
            var plans = storage.get('plans', []);
            var p = {
                id: util.uid(),
                title: opts.title,
                price: Number(opts.price),
                durationMonths: Number(opts.durationMonths),
                description: opts.description,
                features: opts.features,
                createdAt: util.nowISO(),
                active: true
            };
            plans.push(p);
            storage.set('plans', plans);
            return p;
        },
        remove: function(id){
            var plans = storage.get('plans', []);
            plans = plans.filter(function(p){ return p.id !== id; });
            storage.set('plans', plans);
        }
    };

    NS.plan = PlanService;
})(window.SOA_VUE.ns('services'));
