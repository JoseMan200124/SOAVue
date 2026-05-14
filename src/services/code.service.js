(function(NS){
    var util = window.SOA_VUE.services.util;
    var storage = window.SOA_VUE.services.storage;

    var CodeService = {
        generate: function(opts){ return util.code(opts.planId, opts.userId); },
        verify: function(code){
            var orders = storage.get('orders', []);
            var o = orders.find(function(x){ return x.code===code; });
            if(!o) return {valid:false, reason:'Código no encontrado'};
            return {valid:true, order:o};
        }
    };

    NS.code = CodeService;
})(window.SOA_VUE.ns('services'));
