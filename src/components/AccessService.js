(function(NS){
    var G = window.SOA_VUE.services.gateway;

    var AccessService = {
        name: 'AccessService',
        props: ['user'],
        data: function(){ return { code:'', result:null }; },
        computed:{
            myCodes: function(){
                if(!this.user) return [];
                return G.orders.myOrders(this.user.id).map(function(o){ return o.code; });
            }
        },
        methods:{
            verify: function(){ this.result = G.codes.verify(this.code.trim()); }
        },
        template: `
      <div class="card">
        <h3>🔐 Acceso al servicio</h3>
        <div class="grid">
          <div>
            <label>Ingresa tu código</label>
            <input class="input" placeholder="SOA-XXXX-XXXX-YYYYMMDD-AB12CD34" v-model="code" />
            <div style="margin-top:8px;display:flex;gap:8px">
              <button class="btn primary" @click="verify">Verificar</button>
              <select class="input" v-if="user && myCodes.length>0" v-model="code">
                <option value="">— Mis códigos —</option>
                <option v-for="c in myCodes" :key="c" :value="c">{{ c }}</option>
              </select>
            </div>
          </div>
          <div>
            <div v-if="!result" class="muted">Introduce un código válido para ver el contenido del servicio.</div>
            <div v-else-if="result && !result.valid" class="muted" style="color:#fca5a5">❌ {{ result.reason }}</div>
            <div v-else class="card">
              <strong>✅ Acceso concedido</strong>
              <div class="muted">Plan: {{ result.order.planSnapshot.title }} • \${{ result.order.planSnapshot.price.toFixed(2) }}</div>
              <div class="muted">Código: <span class="kbd">{{ result.order.code }}</span></div>
              <div style="margin-top:8px">
                <div class="muted">Contenido simulado del servicio (SOA):</div>
                <pre class="code">{{ JSON.stringify({
                  service:'Reportes Premium',
                  endpoints:['/billing/usage','/reports/monthly','/support/tickets'],
                  features: result.order.planSnapshot.features
                }, null, 2) }}</pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
    };

    NS.AccessService = AccessService;
})(window.SOA_VUE.ns('components'));
