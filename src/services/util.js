(function(NS){
    var Util = {
        uid: function(){ return Math.random().toString(36).slice(2) + Date.now().toString(36); },
        nowISO: function(){ return new Date().toISOString(); },
        code: function(planId, userId){
            var t = new Date();
            var ymd = t.toISOString().slice(0,10).replace(/-/g,'');
            var rnd = crypto.getRandomValues(new Uint32Array(2));
            var r = (rnd[0].toString(36)+rnd[1].toString(36)).toUpperCase().slice(0,8);
            return 'SOA-' + (planId||'plan').slice(0,4).toUpperCase() + '-' +
                (userId||'user').slice(0,4).toUpperCase() + '-' + ymd + '-' + r;
        }
    };
    NS.util = Util;
})(window.SOA_VUE.ns('services'));
