(function(NS){
    var G = window.SOA_VUE.services.gateway;

    var AuthCard = {
        name: 'AuthCard',
        emits: ['authed'],
        data: function(){ return { mode:'login', name:'', email:'', password:'', err:'' }; },
        methods: {
            submit: function(e){
                e.preventDefault(); this.err='';
                try{
                    if(this.mode==='login'){
                        var u = G.auth.login({email:this.email, password:this.password});
                        this.$emit('authed', u);
                    } else {
                        var u2 = G.auth.register({name:this.name, email:this.email, password:this.password});
                        this.$emit('authed', u2);
                    }
                }catch(ex){ this.err = ex.message; }
            },
            fillAdmin: function(){
                alert('Rellené admin para ti');
                this.email='admin@soa.local';
                this.password='Admin123!';
            }
        },
        template: `
      <div class="card">
        <div class="tabs">
          <span class="tab" :class="{active:mode==='login'}" @click="mode='login'">Iniciar sesión</span>
          <span class="tab" :class="{active:mode==='register'}" @click="mode='register'">Registrarme</span>
        </div>
        <form class="grid" @submit="submit">
          <div v-if="mode==='register'">
            <label>Nombre</label>
            <input class="input" v-model="name" required />
          </div>
          <div>
            <label>Correo</label>
            <input class="input" type="email" v-model="email" required />
            <div class="muted" style="margin-top:6px">Admin: <span class="kbd">admin@soa.local / Admin123!</span></div>
          </div>
          <div>
            <label>Contraseña</label>
            <input class="input" type="password" v-model="password" required />
          </div>
          <div v-if="err" class="muted" style="color:#fca5a5">⚠️ {{ err }}</div>
          <div style="display:flex;gap:8px">
            <button class="btn primary" type="submit">{{ mode==='login' ? 'Entrar' : 'Crear cuenta' }}</button>
            <button class="btn warn" v-if="mode==='login'" type="button" @click="fillAdmin">Autollenar Admin</button>
          </div>
        </form>
      </div>
    `
    };

    NS.AuthCard = AuthCard;
})(window.SOA_VUE.ns('components'));
