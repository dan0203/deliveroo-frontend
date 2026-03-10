import { useState, useEffect } from 'react';
import axios from 'axios';
import { CiCircleMinus } from 'react-icons/ci';
import { CiCirclePlus } from 'react-icons/ci';
import logo from './assets/logo.svg';
import './App.css';

function App() {
    const [data, setData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [cart, setCart] = useState([]);
    const [total, setTotal] = useState(0);

    const handleAddToCart = meal => {
        const cartCopy = structuredClone(cart);

        const idEl = cartCopy.findIndex(el => el.id === meal.id);

        if (idEl === -1) {
            cartCopy.push({
                id: meal.id,
                title: meal.title,
                price: Number(meal.price),
                quantity: 1,
            });
        } else {
            cartCopy[idEl].quantity++;
        }

        setCart(cartCopy);
        setTotal(Number(total) + Number(meal.price));
    };

    const handleRemoveFromCart = meal => {
        const cartCopy = structuredClone(cart);

        const idEl = cartCopy.findIndex(el => el.id === meal.id);

        if (idEl !== -1) {
            cartCopy[idEl].quantity--;

            if (cartCopy[idEl].quantity === 0) {
                cartCopy.splice(idEl, 1);
            }

            setTotal(Number(total) - Number(meal.price));
            setCart(cartCopy);
        }
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get('https://site--deliveroo-backend--wlmxgtdpjghq.code.run/');

                setData(response.data);
                setIsLoading(false);
            } catch (error) {
                error.message && console.log(error.message);
                error.response && console.log(error.response.data);
            }
        };

        fetchData();
    }, []);

    return isLoading ? (
        <p>Chargement en cours...</p>
    ) : (
        <>
            <header>
                <div className="top-bar">
                    <div className="container">
                        <div className="logo">
                            <img src={logo} alt="Logo Deliveroo" />
                        </div>
                    </div>
                </div>

                <div className="bottom-bar">
                    <div className="container">
                        <div className="left">
                            <h1 className="title">{data.restaurant.name}</h1>
                            <p className="description">{data.restaurant.description}</p>
                        </div>

                        <div className="right">
                            <img src={data.restaurant.picture} alt="Délicieux plats posés sur une table" />
                        </div>
                    </div>
                </div>
            </header>

            <main>
                <div className="container">
                    <div className="left">
                        {data.categories.map((cat, index) => {
                            return (
                                cat.meals.length > 0 && (
                                    <section key={`${index} ${cat}`}>
                                        <h2 className="section-title">{cat.name}</h2>
                                        <div className="meals">
                                            {cat.meals.map(meal => {
                                                return (
                                                    <article className="meal" key={meal.id} onClick={() => handleAddToCart(meal)}>
                                                        <div className="info">
                                                            <h3 className="meal-title">{meal.title}</h3>
                                                            <p className="meal-description">{meal.description}</p>
                                                            <p className="meal-bottom">
                                                                <span className="meal-price">{meal.price}</span>
                                                                {meal.popular && <span className="meal-popular">Popular</span>}
                                                            </p>
                                                        </div>

                                                        {meal.picture && (
                                                            <div className="right-picture">
                                                                <div className="picture">
                                                                    <img src={meal.picture} alt={meal.title} />
                                                                </div>
                                                            </div>
                                                        )}
                                                    </article>
                                                );
                                            })}
                                        </div>
                                    </section>
                                )
                            );
                        })}
                    </div>

                    <div className="right">
                        <button>Valider mon panier</button>
                        {cart.length === 0 && <p>Votre panier est vide</p>}
                        {cart.length > 0 && (
                            <div className="cart-meals">
                                {cart.map((meal, index) => {
                                    return (
                                        <div className={`cart-meal ${index === cart.length - 1 && 'last'}`} key={meal.id}>
                                            <div className="cart-meal-commands">
                                                <span className="change-quantity" onClick={() => handleRemoveFromCart(meal)}>
                                                    <CiCircleMinus />
                                                </span>
                                                <span>{meal.quantity}</span>
                                                <span className="change-quantity" onClick={() => handleAddToCart(meal)}>
                                                    <CiCirclePlus />
                                                </span>
                                            </div>

                                            <div className="cart-meal-info"></div>
                                            <span>{meal.title}</span>
                                            <span>{meal.price * meal.quantity}</span>
                                        </div>
                                    );
                                })}

                                <div className="cart-total">
                                    <span>Total</span>
                                    <span>{total}</span>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </>
    );
}

export default App;
