// Namespace global seguro para esta app Vue
(function(){
    window.SOA_VUE = window.SOA_VUE || {};
    var ROOT = window.SOA_VUE;
    ROOT.version = 'vue-1.0.0';
    ROOT.ns = function(path){
        return path.split('.').reduce(function(acc, key){
            acc[key] = acc[key] || {};
            return acc[key];
        }, ROOT);
    };
})();
