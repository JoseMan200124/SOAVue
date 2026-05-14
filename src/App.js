(function(NS){
    var G = window.SOA_VUE.services.gateway;

    var App = {
        name: 'App',
        components: {
            NavBar:       window.SOA_VUE.components.Nav,
            AuthCard:     window.SOA_VUE.components.AuthCard,
            AdminPanel:   window.SOA_VUE.components.AdminPanel,
            Marketplace:  window.SOA_VUE.components.Marketplace,
            MyPurchases:  window.SOA_VUE.components.MyPurchases,
            AccessService:window.SOA_VUE.components.AccessService
        },
        data: function(){ return { page:'market', user: G.auth.current() }; },
        methods: {
            onNav:    function(p){ this.page = p; },
            onLogout: function(){ G.auth.logout(); this.user = null; },
            onAuthed: function(u){ this.user = u; },
            buy: function(planId){
                if(!this.user){ alert('Inicia sesión para comprar.'); return; }
                try{
                    var o = G.orders.buy({userId:this.user.id, planId:planId});
                    alert('Compra realizada.\nCódigo: ' + o.code);
                }catch(e){ alert(e.message); }
            }
        },
        template: `
      <div class="container">
        <NavBar :user="user" :page="page" @nav="onNav" @logout="onLogout" />
        <div v-if="!user" class="row" style="grid-template-columns:1fr;">
          <AuthCard @authed="onAuthed" />
        </div>

        <AdminPanel   v-if="user && user.isAdmin && page==='admin'" />
        <Marketplace  v-if="page==='market'" :user="user" @buy="buy" />
        <MyPurchases  v-if="user && page==='purchases'" :user="user" />
        <AccessService v-if="page==='access'" :user="user" />

        <div style="margin-top:18px" class="muted">
          💾 Datos guardados localmente en <span class="kbd">localStorage</span> (solo demo).
        </div>
      </div>
    `
    };

    NS.App = App;
})(window.SOA_VUE.ns('app'));
