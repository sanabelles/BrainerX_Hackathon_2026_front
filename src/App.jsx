import { Routes, Route } from 'react-router-dom';
import ClientLayout from './components/ClientLayout';
import AdminLayout from './components/AdminLayout';

import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Bundles from './pages/Bundles';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';
import OrderTracking from './pages/OrderTracking';
import Loyalty from './pages/Loyalty';
import OrderHistory from './pages/OrderHistory';
import Wishlist from './pages/Wishlist';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import Account from './pages/Account';
import DeliveryPortal from './pages/DeliveryPortal';
import ReviewsPage from './pages/ReviewsPage';
import MyReviews from './pages/MyReviews';
import { About, Contact, FAQ, Legal } from './pages/InfoPages';
import NotFound from './pages/NotFound';

import AdminLogin from './pages/admin/AdminLogin';
import Dashboard from './pages/admin/Dashboard';
import AdminProducts from './pages/admin/Products';
import AdminStock from './pages/admin/Stock';
import AdminCategories from './pages/admin/AdminCategories';
import AdminBundles from './pages/admin/AdminBundles';
import AdminOrders from './pages/admin/AdminOrders';
import AdminDocuments from './pages/admin/AdminDocuments';
import AdminLoyalty from './pages/admin/AdminLoyalty';
import AdminReviews from './pages/admin/AdminReviews';
import AdminUsers from './pages/admin/AdminUsers';
import AdminStats from './pages/admin/AdminStats';
import AdminAuditLog from './pages/admin/AdminAuditLog';
import AdminSettings from './pages/admin/AdminSettings';

export default function App() {
  return (
    <Routes>
      {/* Site public & espace client */}
      <Route element={<ClientLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/boutique" element={<Shop />} />
        <Route path="/produit/:id" element={<ProductDetail />} />
        <Route path="/packs" element={<Bundles />} />
        <Route path="/panier" element={<Cart />} />
        <Route path="/paiement" element={<Checkout />} />
        <Route path="/confirmation/:id" element={<OrderConfirmation />} />
        <Route path="/suivi" element={<OrderTracking />} />
        <Route path="/fidelite" element={<Loyalty />} />
        <Route path="/mes-commandes" element={<OrderHistory />} />
        <Route path="/liste-de-souhaits" element={<Wishlist />} />
        <Route path="/connexion" element={<Login />} />
        <Route path="/inscription" element={<Register />} />
        <Route path="/mot-de-passe-oublie" element={<ForgotPassword />} />
        <Route path="/compte" element={<Account />} />
        <Route path="/avis" element={<ReviewsPage />} />
        <Route path="/mes-avis" element={<MyReviews />} />
        <Route path="/livreur" element={<DeliveryPortal />} />
        <Route path="/a-propos" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/mentions-legales" element={<Legal />} />
      </Route>

      {/* Back-office administration */}
      <Route path="/admin/connexion" element={<AdminLogin />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="produits" element={<AdminProducts />} />
        <Route path="stocks" element={<AdminStock />} />
        <Route path="categories" element={<AdminCategories />} />
        <Route path="packs" element={<AdminBundles />} />
        <Route path="commandes" element={<AdminOrders />} />
        <Route path="documents" element={<AdminDocuments />} />
        <Route path="fidelite" element={<AdminLoyalty />} />
        <Route path="avis" element={<AdminReviews />} />
        <Route path="utilisateurs" element={<AdminUsers />} />
        <Route path="statistiques" element={<AdminStats />} />
        <Route path="journal-audit" element={<AdminAuditLog />} />
        <Route path="parametres" element={<AdminSettings />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
