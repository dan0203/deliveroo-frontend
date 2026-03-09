import { useState, useEffect } from 'react';
import axios from 'axios';
import logo from './assets/logo.svg';
import './App.css';

function App() {
    const [data, setData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    const fetchData = async () => {
        try {
            const response = await axios.get(
                'https://site--deliveroo-backend--wlmxgtdpjghq.code.run/',
            );

            setData(response.data);
            setIsLoading(false);
        } catch (error) {
            error.message && console.log(error.message);
            error.response && console.log(error.response.data);
        }
    };

    useEffect(() => {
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
                            <p className="description">
                                {data.restaurant.description}
                            </p>
                        </div>

                        <div className="right">
                            <img
                                src={data.restaurant.picture}
                                alt="Délicieux plats posés sur une table"
                            />
                        </div>
                    </div>
                </div>
            </header>

            <main>
                <div className="container">
                    <div className="left">
                        {data.categories.map((cat, index) => {
                            return (
                                <section key={`${index} ${cat}`}>
                                    <h2 className="section-title">
                                        {cat.name}
                                    </h2>
                                    <div className="meals">
                                        {cat.meals.map(meal => {
                                            return (
                                                <article
                                                    className="meal"
                                                    key={meal.id}
                                                >
                                                    <div className="info">
                                                        <h3 className="meal-title">
                                                            {meal.title}
                                                        </h3>
                                                        <p className="meal-description">
                                                            {meal.description}
                                                        </p>
                                                        <p className="meal-bottom">
                                                            <span className="meal-price">
                                                                {meal.price}
                                                            </span>
                                                            {meal.popular && (
                                                                <span className="meal-popular">
                                                                    Popular
                                                                </span>
                                                            )}
                                                        </p>
                                                    </div>

                                                    {meal.picture && (
                                                        <div className="right-picture">
                                                            <div className="picture">
                                                                <img
                                                                    src={
                                                                        meal.picture
                                                                    }
                                                                    alt={
                                                                        meal.title
                                                                    }
                                                                />
                                                            </div>
                                                        </div>
                                                    )}
                                                </article>
                                            );
                                        })}
                                    </div>
                                </section>
                            );
                        })}
                    </div>

                    <div className="right">
                        <button>Valider mon panier</button>
                        <p>Votre panier est vide</p>
                    </div>
                </div>
            </main>
        </>
    );
}

export default App;
