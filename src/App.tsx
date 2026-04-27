import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, MapPin, Plus, Trash2, X, MessageCircle, ChevronRight } from 'lucide-react';
import { cn } from './lib/utils';

const MENU_DATA = {
  "informacion_restaurante": {
    "nombre": "Mondragon Pizza",
    "telefonos": ["956 752 550"],
    "whatsapp": "956 752 550",
    "notas": "Cuenta con servicio de Delivery."
  },
  "menu": [
    {
      "categoria": "Pizzas",
      "tamanos": ["FAMILIAR", "GRANDE", "PERSONAL"],
      "items": [
        { "id": "p1", "nombre": "Americana", "precios": { "familiar": 27.00, "grande": 20.00, "personal": 12.00 }, "descripcion": "Salsa de tomate, mozzarella y jamón inglés." },
        { "id": "p2", "nombre": "2 Quesos", "precios": { "familiar": 27.00, "grande": 20.00, "personal": 12.00 }, "descripcion": "Mezcla de queso mozzarella y queso andino." },
        { "id": "p3", "nombre": "Pepperoni", "precios": { "familiar": 28.00, "grande": 22.00, "personal": 12.00 }, "descripcion": "Abundante pepperoni y extra queso mozzarella." },
        { "id": "p4", "nombre": "Hawaiana", "precios": { "familiar": 29.00, "grande": 23.00, "personal": 13.00 }, "descripcion": "Jamón inglés y piña seleccionada." },
        { "id": "p5", "nombre": "Pollo", "precios": { "familiar": 32.00, "grande": 26.00, "personal": 13.00 }, "descripcion": "Pollo deshilachado con pimientos y cebolla." },
        { "id": "p6", "nombre": "BBQ Chicken", "precios": { "familiar": 32.00, "grande": 26.00, "personal": 14.00 }, "descripcion": "Pollo con salsa BBQ y cebolla blanca." },
        { "id": "p7", "nombre": "Búfalo Chicken", "precios": { "familiar": 32.00, "grande": 26.00, "personal": 14.00 }, "descripcion": "Pollo en salsa búfalo picante suave." },
        { "id": "p8", "nombre": "Full Meat", "precios": { "familiar": 32.00, "grande": 26.00, "personal": 13.00 }, "descripcion": "Carne, pepperoni, jamón y tocino." },
        { "id": "p9", "nombre": "Brava", "precios": { "familiar": 32.00, "grande": 27.00, "personal": 14.00 }, "descripcion": "Chorizo artesanal y jalapeños." },
        { "id": "p10", "nombre": "Primavera", "precios": { "familiar": 32.00, "grande": 27.00, "personal": 15.00 }, "descripcion": "Champiñones, pimientos, aceitunas y cebolla." },
        { "id": "p11", "nombre": "Suprema", "precios": { "familiar": 33.00, "grande": 27.00, "personal": 15.00 }, "descripcion": "La combinación de todo lo que te gusta." }
      ]
    },
    {
      "categoria": "Alitas y Piqueos",
      "items": [
        { "id": "a1", "nombre": "Alitas BBQ", "precio": 15.00, "descripcion": "Alitas bañadas en nuestra salsa BBQ artesanal." },
        { "id": "a2", "nombre": "Alitas Búfalo", "precio": 15.00, "descripcion": "Alitas picantes con el toque clásico búfalo." },
        { "id": "a3", "nombre": "Alitas Acevichada", "precio": 15.00, "descripcion": "Fusión única con crema acevichada." },
        { "id": "a4", "nombre": "Alitas Crispy", "precio": 16.00, "descripcion": "Súper crujientes y doraditas." },
        { "id": "a5", "nombre": "Chicharrón de Pollo", "precio": 16.00, "descripcion": "Trozos de pollo crocantes con papas." }
      ]
    },
    {
      "categoria": "Hamburguesas y Extras",
      "items": [
        { "id": "h1", "nombre": "Royal", "precio": 10.00, "descripcion": "Carne, huevo, queso, lechuga y tomate." },
        { "id": "h2", "nombre": "Peruanita", "precio": 10.00, "descripcion": "Con un toque de ají especial y camote frito." },
        { "id": "h3", "nombre": "Mítico", "precio": 12.00, "descripcion": "Doble carne y extra queso cheddar." },
        { "id": "h4", "nombre": "Salchipapas", "precio": 10.00, "descripcion": "Papas fritas con salchicha Frankfurt." }
      ]
    },
    {
      "categoria": "Promociones",
      "items": [
        { 
          "id": "pr1",
          "nombre": "Promoción 2 Pizzas Grandes", 
          "descripcion": "2 Pizzas Grandes | 8 Piezas. Aplica: Americana, Peperoni, Hawaiana y 2 Quesos.", 
          "precio": 35.00 
        },
        { 
          "id": "pr2",
          "nombre": "Combo Familiar", 
          "descripcion": "2 Pizzas Familiares (Pizza de 12 piezas de 37 cm) + Gaseosa Pepsi 1.5 Lt. Aplica: Americana, Peperoni, Hawaiana y 2 Quesos.", 
          "precio": 55.00 
        },
        { 
          "id": "pr3",
          "nombre": "Pizza Familiar + Gaseosa", 
          "descripcion": "1 Pizza Familiar (Pizza de 12 piezas de 37 cm) + Gaseosa Pepsi.", 
          "precio": 29.99 
        }
      ]
    }
  ]
};

const CATEGORY_ICONS: Record<string, string> = {
  "Pizzas": "🍕",
  "Alitas y Piqueos": "🍗",
  "Hamburguesas y Extras": "🍔",
  "Promociones": "🎁"
};

const CATEGORY_IMAGES: Record<string, string> = {
  "Pizzas": "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=400&auto=format&fit=crop",
  "Alitas y Piqueos": "https://images.unsplash.com/photo-1527477396000-e27163b481c2?q=80&w=400&auto=format&fit=crop",
  "Hamburguesas y Extras": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=400&auto=format&fit=crop",
  "Promociones": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=400&auto=format&fit=crop"
};

export default function App() {
  const [activeCategory, setActiveCategory] = useState(MENU_DATA.menu[0].categoria);
  const [cart, setCart] = useState<any[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [selectedSize, setSelectedSize] = useState<string>('familiar');
  
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const cartTotal = cart.reduce((acc, item) => acc + item.finalPrice * item.cantidad, 0);

  const scrollToCategory = (category: string) => {
    setActiveCategory(category);
    sectionRefs.current[category]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleAddToCart = (product: any) => {
    if (product.precios) {
      setSelectedProduct(product);
      setSelectedSize('familiar'); // Default size
    } else {
      const newItem = {
        ...product,
        finalPrice: product.precio,
        cartId: Date.now(),
        cantidad: 1
      };
      setCart([...cart, newItem]);
    }
  };

  const confirmSizeSelection = () => {
    const newItem = {
      ...selectedProduct,
      finalPrice: selectedProduct.precios[selectedSize.toLowerCase()],
      tamano: selectedSize,
      cartId: Date.now(),
      cantidad: 1
    };
    setCart([...cart, newItem]);
    setSelectedProduct(null);
  };

  const sendToWhatsApp = () => {
    const phone = MENU_DATA.informacion_restaurante.whatsapp.replace(/\s/g, '');
    let message = `*🍕 Pedido Mondragón Pizza*\n\n`;
    
    cart.forEach(item => {
      message += `• ${item.cantidad}x ${item.nombre}${item.tamano ? ` (${item.tamano})` : ''} - S/ ${(item.finalPrice * item.cantidad).toFixed(2)}\n`;
    });
    
    message += `\n*Total a pagar: S/ ${cartTotal.toFixed(2)}*\n\nGracias!`;
    
    const url = `https://wa.me/51${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-background flex justify-center w-full relative">
      {/* Mobile constraint container */}
      <div className="w-full max-w-[500px] bg-white min-h-screen shadow-[0_0_80px_rgba(0,0,0,0.12)] relative flex flex-col overflow-x-hidden">
        
        {/* Header Sticky */}
        <header className="sticky top-0 z-40 glass px-5 py-4 flex justify-between items-center rounded-b-[2.5rem]">
          <div className="flex flex-col">
            <h1 className="font-chewy text-2xl text-primary leading-none tracking-tight">Mondragon Pizza</h1>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Sabor que apasiona</span>
          </div>
          <div className="flex items-center gap-2">
            <a href={`https://wa.me/51${MENU_DATA.informacion_restaurante.whatsapp.replace(/\s/g, '')}`} target="_blank" rel="noreferrer" className="w-11 h-11 rounded-full bg-green-50 text-green-600 flex items-center justify-center shadow-sm hover:scale-105 transition-transform">
              <MessageCircle size={22} />
            </a>
            <button className="w-11 h-11 rounded-full bg-slate-50 text-slate-700 flex items-center justify-center shadow-sm hover:scale-105 transition-transform">
              <MapPin size={22} />
            </button>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="w-11 h-11 rounded-full bg-primary/10 text-primary flex items-center justify-center shadow-sm relative hover:scale-105 transition-transform"
            >
              <ShoppingCart size={22} />
              {cart.length > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-secondary text-slate-900 text-[10px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center shadow-md border-2 border-white"
                >
                  {cart.length}
                </motion.span>
              )}
            </button>
          </div>
        </header>

        {/* Infinity Marquee */}
        <div className="bg-primary text-white py-3 overflow-hidden flex select-none pointer-events-none shadow-lg z-10">
          <div className="flex animate-marquee whitespace-nowrap flex-none">
            <span className="font-quicksand font-bold tracking-[0.2em] text-[11px] uppercase px-4">
              PIZZAS FAMILIARES • ALITAS BBQ • HAMBURGUESAS • DELIVERY: {MENU_DATA.informacion_restaurante.whatsapp} • PIZZAS FAMILIARES • ALITAS BBQ • HAMBURGUESAS • DELIVERY: {MENU_DATA.informacion_restaurante.whatsapp} •
            </span>
            <span className="font-quicksand font-bold tracking-[0.2em] text-[11px] uppercase px-4">
              PIZZAS FAMILIARES • ALITAS BBQ • HAMBURGUESAS • DELIVERY: {MENU_DATA.informacion_restaurante.whatsapp} • PIZZAS FAMILIARES • ALITAS BBQ • HAMBURGUESAS • DELIVERY: {MENU_DATA.informacion_restaurante.whatsapp} •
            </span>
          </div>
        </div>

        {/* Main Banner */}
        <div className="px-4 py-6">
          <div className="w-full aspect-[16/9] rounded-[2rem] overflow-hidden shadow-2xl relative group">
            <img 
              src="./banner promo.png" 
              alt="Banner Mondragon Pizza" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end items-end p-6">
              <span className="bg-secondary text-slate-900 text-[10px] font-black px-3 py-1 rounded-full mb-3 animate-pulse uppercase tracking-wider">PROMOCIÓN</span>
              <button 
                onClick={() => scrollToCategory('Promociones')}
                className="bg-white text-slate-900 font-nunito font-extrabold text-xs px-5 py-2.5 rounded-xl shadow-lg active:scale-95 transition-all hover:bg-primary hover:text-white flex items-center gap-2 group/btn"
              >
                Ver Promociones <ChevronRight size={14} className="group-hover/btn:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        {/* Category Navigation (Scroll Pills) */}
        <div className="sticky top-[78px] z-30 bg-white/90 backdrop-blur-md py-4 px-4 overflow-x-auto no-scrollbar border-b border-slate-50">
          <div className="flex gap-3">
            {MENU_DATA.menu.map(cat => (
              <button
                key={cat.categoria}
                onClick={() => scrollToCategory(cat.categoria)}
                className={cn(
                  "px-5 py-2.5 rounded-full whitespace-nowrap font-nunito font-bold text-sm transition-all shadow-sm flex items-center gap-2",
                  activeCategory === cat.categoria 
                    ? "bg-primary text-white scale-105 shadow-primary/30" 
                    : "bg-slate-50 text-slate-500 hover:bg-slate-100 border border-slate-100"
                )}
              >
                <span>{CATEGORY_ICONS[cat.categoria] || '🍽️'}</span>
                {cat.categoria}
              </button>
            ))}
          </div>
        </div>

        {/* All Products Display */}
        <main className="flex-1 p-4 pb-32 space-y-12">
          {MENU_DATA.menu.map((category) => (
            <section 
              key={category.categoria} 
              id={category.categoria}
              ref={el => { sectionRefs.current[category.categoria] = el as HTMLDivElement; }}
              className="scroll-mt-36"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px bg-slate-100 flex-1" />
                <h2 className="font-chewy text-2xl text-slate-800 tracking-wide">{category.categoria}</h2>
                <div className="h-px bg-slate-100 flex-1" />
              </div>

              <div className="grid grid-cols-1 gap-6">
                {category.items.map((producto: any) => (
                  <motion.div 
                    key={producto.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-[2rem] p-4 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-slate-50 flex items-center gap-5 group"
                  >
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden bg-slate-50 relative shrink-0">
                      <img 
                        src={CATEGORY_IMAGES[category.categoria]} 
                        alt={producto.nombre} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                      />
                    </div>
                    
                    <div className="flex-1 py-1">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-nunito font-extrabold text-lg text-slate-800 leading-tight">{producto.nombre}</h3>
                        {producto.precios ? (
                           <span className="text-[10px] font-black text-primary bg-primary/10 px-2 py-0.5 rounded-full uppercase">3 Tamaños</span>
                        ) : (
                           <span className="font-nunito font-black text-secondary text-lg">S/ {producto.precio.toFixed(2)}</span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400 font-quicksand line-clamp-2 mb-3 leading-relaxed">
                        {producto.descripcion || "Disfruta de nuestro sabor único y artesanal hecho con los mejores ingredientes."}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        {producto.precios ? (
                          <span className="font-nunito font-black text-secondary text-lg">Desde S/ {producto.precios.personal.toFixed(2)}</span>
                        ) : (
                          <div /> 
                        )}
                        <button 
                          onClick={() => handleAddToCart(producto)}
                          className="px-5 py-2 rounded-full bg-primary text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-primary/25 active:scale-95 transition-all"
                        >
                          <Plus size={14} /> Añadir
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>
          ))}
        </main>

        {/* Floating Cart Bar (Island Effect) */}
        <AnimatePresence>
          {cart.length > 0 && !isCartOpen && (
            <motion.div 
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-2.5rem)] max-w-[440px] z-40"
            >
              <button 
                onClick={() => setIsCartOpen(true)}
                className="w-full glass-dark text-white rounded-[1.75rem] p-4 flex items-center justify-between shadow-[0_20px_50px_rgba(0,0,0,0.3)] hover:scale-[1.02] transition-all overflow-hidden relative group active:scale-95"
              >
                {/* Shimmer Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]" />
                
                <div className="flex items-center gap-4 relative z-10">
                  <div className="w-11 h-11 bg-white/15 backdrop-blur-xl rounded-full flex items-center justify-center shadow-inner">
                    <ShoppingCart size={22} className="text-secondary" />
                  </div>
                  <div className="text-left font-nunito">
                    <p className="font-extrabold text-sm tracking-wide">{cart.length} {cart.length === 1 ? 'Producto' : 'Productos'}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Toca para ver el pedido</p>
                  </div>
                </div>
                <div className="text-right relative z-10">
                  <span className="font-chewy text-2xl text-secondary tracking-wide">
                    S/ {cartTotal.toFixed(2)}
                  </span>
                </div>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Size Selection Modal (Pizzas) */}
        <AnimatePresence>
          {selectedProduct && (
             <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
               <motion.div 
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 exit={{ opacity: 0 }}
                 onClick={() => setSelectedProduct(null)}
                 className="absolute inset-0 bg-black/60 backdrop-blur-md"
               />
               <motion.div 
                 initial={{ scale: 0.8, opacity: 0, y: 50 }}
                 animate={{ scale: 1, opacity: 1, y: 0 }}
                 exit={{ scale: 0.8, opacity: 0, y: 50 }}
                 className="bg-white rounded-[3rem] w-full max-w-sm overflow-hidden shadow-2xl relative z-10 p-8"
               >
                 <div className="text-center mb-8">
                   <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-4xl">🍕</div>
                   <h3 className="font-chewy text-3xl text-primary mb-2">{selectedProduct.nombre}</h3>
                   <p className="text-slate-400 text-sm font-quicksand">Elige el tamaño perfecto para ti</p>
                 </div>
                 
                 <div className="space-y-3 mb-8">
                   {['familiar', 'grande', 'personal'].map((size) => (
                     <button 
                       key={size}
                       onClick={() => setSelectedSize(size)}
                       className={cn(
                         "w-full p-4 rounded-2xl flex items-center justify-between border-2 transition-all",
                         selectedSize === size 
                           ? "border-primary bg-primary/5 shadow-md shadow-primary/5" 
                           : "border-slate-100 bg-slate-50 text-slate-500"
                       )}
                     >
                       <div className="flex items-center gap-3">
                         <div className={cn(
                           "w-5 h-5 rounded-full border-2 flex items-center justify-center",
                           selectedSize === size ? "border-primary bg-primary" : "border-slate-300"
                         )}>
                           {selectedSize === size && <div className="w-2 h-2 bg-white rounded-full" />}
                         </div>
                         <span className={cn("font-bold capitalize", selectedSize === size ? "text-primary" : "text-slate-700")}>
                           {size}
                         </span>
                       </div>
                       <span className="font-black text-slate-800">S/ {selectedProduct.precios[size].toFixed(2)}</span>
                     </button>
                   ))}
                 </div>
                 
                 <div className="flex gap-3">
                    <button 
                      onClick={() => setSelectedProduct(null)}
                      className="flex-1 py-4 bg-slate-100 text-slate-500 rounded-2xl font-bold transition-all hover:bg-slate-200"
                    >
                      Cancelar
                    </button>
                    <button 
                      onClick={confirmSizeSelection}
                      className="flex-[2] py-4 bg-primary text-white rounded-2xl font-bold shadow-lg shadow-primary/30 active:scale-95 transition-all flex items-center justify-center gap-2"
                    >
                      Añadir Pedido <ChevronRight size={18} />
                    </button>
                 </div>
               </motion.div>
             </div>
          )}
        </AnimatePresence>

        {/* Cart Modal Slide-up */}
        <AnimatePresence>
          {isCartOpen && (
            <>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsCartOpen(false)}
                className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 max-w-[500px] mx-auto"
              />
              <motion.div 
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[500px] h-[90vh] bg-white rounded-t-[3rem] z-50 flex flex-col shadow-2xl overflow-hidden"
              >
                <div className="p-6 border-b border-slate-100 flex justify-between items-center glass rounded-t-[3rem] sticky top-0 z-20">
                  <h2 className="font-chewy text-2xl text-slate-800 flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-xl"><ShoppingCart className="text-primary" size={24} /></div>
                    Mi Pedido
                  </h2>
                  <button onClick={() => setIsCartOpen(false)} className="p-2.5 bg-slate-100 rounded-full text-slate-500 hover:bg-slate-200 transition-colors">
                    <X size={22} />
                  </button>
                </div>
                
                <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
                  {cart.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-slate-300">
                      <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                        <ShoppingCart size={40} className="opacity-20" />
                      </div>
                      <p className="font-nunito font-bold text-lg">Tu carrito está vacío</p>
                      <p className="text-xs font-bold uppercase tracking-widest mt-1 opacity-50">¡Anímate a probar algo rico!</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {cart.map((item) => (
                        <motion.div 
                          layout
                          key={item.cartId} 
                          className="flex items-center gap-4 bg-slate-50/50 p-4 rounded-3xl border border-slate-100 group"
                        >
                          <div className="w-16 h-16 rounded-2xl overflow-hidden bg-white shrink-0 shadow-sm">
                            <img src={CATEGORY_IMAGES[MENU_DATA.menu.find(c => c.items.some((i: any) => i.id === item.id))?.categoria || 'Pizzas']} alt={item.nombre} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-slate-800 text-base truncate">{item.nombre}</h4>
                            <p className="text-primary font-bold text-xs uppercase tracking-widest mt-0.5">{item.tamano || 'Estándar'}</p>
                            <p className="text-secondary font-black text-sm mt-1">S/ {(item.finalPrice * item.cantidad).toFixed(2)}</p>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            <button 
                              onClick={() => setCart(cart.filter(c => c.cartId !== item.cartId))} 
                              className="w-9 h-9 flex items-center justify-center text-red-400 bg-red-50 rounded-full hover:bg-red-100 transition-colors"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="p-8 bg-white border-t border-slate-100 pb-10">
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center text-slate-400 text-sm font-bold">
                      <span>Subtotal:</span>
                      <span>S/ {(cartTotal * 0.82).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center text-slate-400 text-sm font-bold">
                      <span>IGV (18%):</span>
                      <span>S/ {(cartTotal * 0.18).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center pt-3 border-t border-dashed border-slate-200">
                      <span className="font-nunito font-black text-slate-800 text-lg uppercase tracking-wider">Total:</span>
                      <span className="font-chewy text-4xl text-primary">S/ {cartTotal.toFixed(2)}</span>
                    </div>
                  </div>
                  
                  <button 
                    onClick={sendToWhatsApp}
                    disabled={cart.length === 0}
                    className="w-full py-5 bg-green-500 hover:bg-green-600 disabled:bg-slate-100 disabled:text-slate-300 text-white rounded-[2rem] font-bold flex items-center justify-center gap-3 shadow-xl shadow-green-500/30 transition-all active:scale-95 group relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]" />
                    <MessageCircle size={26} className="relative z-10" />
                    <span className="text-lg relative z-10">Pedir por WhatsApp</span>
                  </button>
                  <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-4">
                    {MENU_DATA.informacion_restaurante.notas}
                  </p>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
