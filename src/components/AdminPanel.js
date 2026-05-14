(function(NS){
    var G = window.SOA_VUE.services.gateway;

    var AdminPanel = {
        name: 'AdminPanel',
        data: function(){ return {
            list: G.plans.list(),
            title: '', price: '', duration: 1, desc: '',
            features: 'Soporte por correo;Panel básico;Acceso API limitado'
        }; },
        methods: {
            create: function(e){
                e.preventDefault();
                var feats = this.features.split(';').map(function(s){return s.trim();}).filter(Boolean);
                G.plans.create({title:this.title, price:this.price, durationMonths:this.duration, description:this.desc, features:feats});
                this.list = G.plans.list();
                this.title=''; this.price=''; this.duration=1; this.desc='';
            },
            remove: function(id){
                if(confirm('¿Eliminar este plan?')){
                    G.plans.remove(id); this.list = G.plans.list();
                }
            }
        },
        template: `
      <div class="row">
        <div class="card">
          <h3>📦 Crear plan</h3>
          <form class="grid" @submit="create">
            <div class="grid grid-2">
              <div>
                <label>Título</label>
                <input class="input" v-model="title" required />
              </div>
              <div>
                <label>Precio (USD)</label>
                <input class="input" type="number" step="0.01" v-model="price" required />
              </div>
            </div>
            <div class="grid grid-2">
              <div>
                <label>Duración (meses)</label>
                <input class="input" type="number" min="1" v-model="duration" required />
              </div>
              <div>
                <label>Características (separadas por “;”)</label>
                <input class="input" v-model="features" />
              </div>
            </div>
            <div>
              <label>Descripción</label>
              <textarea class="input" rows="3" v-model="desc"></textarea>
            </div>
            <div><button class="btn primary">Guardar plan</button></div>
          </form>
        </div>
        <div class="card">
          <h3>🧾 Planes</h3>
          <div class="list">
            <div v-if="list.length===0" class="empty">No hay planes aún.</div>
            <div v-for="p in list" :key="p.id" class="card" style="padding:12px">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <strong>{{ p.title }}</strong>
                <button class="btn danger" @click="remove(p.id)">Eliminar</button>
              </div>
              <div class="muted">\${{ p.price.toFixed(2) }} • {{ p.durationMonths }} mes(es)</div>
              <div v-if="p.description" style="margin-top:6px" class="muted">{{ p.description }}</div>
              <div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:6px">
                <span v-for="(f,i) in p.features" :key="i" class="pill">✅ {{ f }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
    };

    NS.AdminPanel = AdminPanel;
})(window.SOA_VUE.ns('components'));
