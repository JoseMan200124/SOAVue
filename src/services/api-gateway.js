(function(NS){
    var ApiGateway = {
        auth: {
            login:    window.SOA_VUE.services.auth.login,
            register: window.SOA_VUE.services.auth.register,
            logout:   window.SOA_VUE.services.auth.logout,
            current:  window.SOA_VUE.services.auth.current
        },
        plans: {
            list:   window.SOA_VUE.services.plan.list,
            create: window.SOA_VUE.services.plan.create,
            remove: window.SOA_VUE.services.plan.remove
        },
        orders: {
            buy:      window.SOA_VUE.services.order.buy,
            myOrders: window.SOA_VUE.services.order.listByUser
        },
        codes: {
            verify: window.SOA_VUE.services.code.verify
        },
        boot: function(){ window.SOA_VUE.services.auth.init(); }
    };

    ApiGateway.boot();
    NS.gateway = ApiGateway;
})(window.SOA_VUE.ns('services'));
