(function(NS){
    var G = window.SOA_VUE.services.gateway;

    var Marketplace = {
        name: 'Marketplace',
        props: ['user'],
        emits: ['buy'],
        data: function(){ return { plans: G.plans.list(), intervalId: null }; },
        mounted: function(){
            this.intervalId = setInterval(() => { this.plans = G.plans.list(); }, 1000);
        },
        unmounted: function(){
            if(this.intervalId) clearInterval(this.intervalId);
        },
        methods:{
            buyPlan: function(id){ this.$emit('buy', id); }
        },
        template: `
      <div class="card">
        <h3>🛒 Marketplace</h3>
        <div class="list">
          <div v-if="plans.length===0" class="empty">El administrador aún no publica planes.</div>
          <div v-for="p in plans" :key="p.id" class="card" style="padding:12px">
            <div style="display:flex;justify-content:space-between;align-items:center; gap:12px; flex-wrap:wrap">
              <div>
                <strong style="font-size:18px">{{ p.title }}</strong>
                <div class="muted">\${{ p.price.toFixed(2) }} • {{ p.durationMonths }} mes(es)</div>
              </div>
              <div style="display:flex;gap:8px">
                <button class="btn primary" :disabled="!user" @click="buyPlan(p.id)">{{ user ? 'Comprar' : 'Inicia sesión' }}</button>
              </div>
            </div>
            <div v-if="p.description" class="muted" style="margin-top:6px">{{ p.description }}</div>
            <div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:6px">
              <span v-for="(f,i) in p.features" :key="i" class="pill">✔ {{ f }}</span>
            </div>
          </div>
        </div>
      </div>
    `
    };

    NS.Marketplace = Marketplace;
})(window.SOA_VUE.ns('components'));
