(function(NS){
    var PREFIX = 'soa_vue_fs_v1_';
    var Storage = {
        get: function(k, def){
            try{
                var v = localStorage.getItem(PREFIX + k);
                return v ? JSON.parse(v) : def;
            }catch(e){ return def; }
        },
        set: function(k, v){ localStorage.setItem(PREFIX + k, JSON.stringify(v)); },
        remove: function(k){ localStorage.removeItem(PREFIX + k); }
    };
    NS.storage = Storage;
})(window.SOA_VUE.ns('services'));
