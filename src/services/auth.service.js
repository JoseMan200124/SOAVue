(function(NS){
    var storage = window.SOA_VUE.services.storage;
    var util = window.SOA_VUE.services.util;

    var AuthService = {
        init: function(){
            var users = storage.get('users', []);
            if(!users.some(function(u){ return u.email === 'admin@soa.local'; })){
                users.push({
                    id: util.uid(),
                    name: 'Administrador',
                    email: 'admin@soa.local',
                    password: 'Admin123!', // demo
                    isAdmin: true,
                    createdAt: util.nowISO()
                });
                storage.set('users', users);
            }
        },
        register: function(opts){
            var users = storage.get('users', []);
            if(users.some(function(u){ return u.email===opts.email; })) throw new Error('Ese correo ya está registrado.');
            var u = { id: util.uid(), name: opts.name, email: opts.email, password: opts.password, isAdmin:false, createdAt: util.nowISO() };
            users.push(u); storage.set('users', users);
            storage.set('currentUserId', u.id);
            var safe = { id:u.id, name:u.name, email:u.email, isAdmin:u.isAdmin, createdAt:u.createdAt };
            return safe;
        },
        login: function(opts){
            var users = storage.get('users', []);
            var u = users.find(function(x){ return x.email===opts.email && x.password===opts.password; });
            if(!u) throw new Error('Credenciales inválidas.');
            storage.set('currentUserId', u.id);
            var safe = { id:u.id, name:u.name, email:u.email, isAdmin:u.isAdmin, createdAt:u.createdAt };
            return safe;
        },
        logout: function(){ storage.remove('currentUserId'); },
        current: function(){
            var id = storage.get('currentUserId', null);
            if(!id) return null;
            var users = storage.get('users', []);
            var u = users.find(function(x){ return x.id===id; });
            if(!u) return null;
            var safe = { id:u.id, name:u.name, email:u.email, isAdmin:u.isAdmin, createdAt:u.createdAt };
            return safe;
        }
    };

    NS.auth = AuthService;
})(window.SOA_VUE.ns('services'));
