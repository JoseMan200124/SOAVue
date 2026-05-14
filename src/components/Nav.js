(function(NS){
    var Nav = {
        name: 'NavBar',
        props: ['user','page'],
        emits: ['nav','logout'],
        template: `
      <div class="nav">
        <div class="brand">
          SOA Lite <span class="tag">Vue 3</span>
        </div>
        <div class="right">
          <button class="tab" :class="{active:page==='market'}" @click="$emit('nav','market')">Marketplace</button>
          <button class="tab" v-if="user" :class="{active:page==='purchases'}" @click="$emit('nav','purchases')">Mis compras</button>
          <button class="tab" :class="{active:page==='access'}" @click="$emit('nav','access')">Acceder servicio</button>
          <button class="tab" v-if="user && user.isAdmin" :class="{active:page==='admin'}" @click="$emit('nav','admin')">Admin</button>
          <template v-if="user">
            <span class="badge">{{ user.isAdmin ? 'Admin' : 'Usuario' }}</span>
            <span class="muted">{{ user.email }}</span>
            <button class="btn danger" @click="$emit('logout')">Salir</button>
          </template>
        </div>
      </div>
    `
    };
    NS.Nav = Nav;
})(window.SOA_VUE.ns('components'));
