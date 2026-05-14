(function(NS){
    var G = window.SOA_VUE.services.gateway;

    var MyPurchases = {
        name: 'MyPurchases',
        props: ['user'],
        data: function(){ return { rows: this.user ? G.orders.myOrders(this.user.id) : [], intervalId: null }; },
        mounted: function(){
            this.intervalId = setInterval(() => {
                if(this.user) this.rows = G.orders.myOrders(this.user.id);
            }, 1000);
        },
        unmounted: function(){
            if(this.intervalId) clearInterval(this.intervalId);
        },
        template: `
      <div class="card">
        <h3>🧾 Mis compras</h3>
        <div v-if="!rows || rows.length===0" class="empty">Aún no has comprado nada.</div>
        <table v-else class="table">
          <thead><tr><th>Fecha</th><th>Plan</th><th>Precio</th><th>Estado</th><th>Código</th></tr></thead>
          <tbody>
            <tr v-for="r in rows" :key="r.id">
              <td>{{ new Date(r.createdAt).toLocaleString() }}</td>
              <td>{{ r.planSnapshot.title }}</td>
              <td>\${{ r.planSnapshot.price.toFixed(2) }}</td>
              <td><span class="badge">{{ r.status }}</span></td>
              <td><span class="kbd">{{ r.code }}</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    `
    };

    NS.MyPurchases = MyPurchases;
})(window.SOA_VUE.ns('components'));
