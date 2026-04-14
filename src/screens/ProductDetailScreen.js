import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from "react-native";

export default function ProductDetailScreen({ route, navigation, cart, setCart, fav = [], setFav }) {
    const { name, price, image, description } = route.params;

    const isFavorite = fav.some(item => item.name === name);

    const toggleFavorite = () => {
        if (isFavorite) {
            const nuevosFavoritos = fav.filter(item => item.name !== name);
            setFav(nuevosFavoritos);
            alert("Producto desmarcado de favoritos");
        } else {
            const newFavorite = { name, price, image }; 
            setFav([...fav, newFavorite]);
            alert("Producto marcado como favorito");
        }
    };

    return (
        <ScrollView style={styles.container}>
            <Image source={ image } style={styles.image}/>
            <View style={styles.infoContainer}>
                <Text style={styles.name}>{name}</Text>
                <Text style={styles.price}>${price}</Text>
                <Text style={styles.description}>{description}</Text>
                
                <TouchableOpacity 
                    style={styles.button} 
                    onPress={() => {
                        const newProduct = {name, price, image}; 
                        setCart([...cart, newProduct]);
                        alert("Producto agregado al carrito");
                    }}
                >
                    <Text style={styles.buttonText}>Agregar al Carrito</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                    style={[styles.button2, isFavorite ? styles.buttonRemoveFav : null]} 
                    onPress={toggleFavorite}
                >
                    <Text style={styles.buttonText2}>
                        {isFavorite ? "Desmarcar de Favoritos" : "Marcar como Favorito"}
                    </Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f5f5f5"
    },
    image: {
        width: "100%",
        height: 180,
    },
    infoContainer: {
        padding: 20
    },
    name: {
        fontSize: 26,
        fontWeight: "bold",
        color: "#111"
    },
    price: {
        fontSize: 22,
        color: "#cc2e2e",
        marginTop: 10,
        fontWeight: "600"
    },
    description: {
        marginTop: 20,
        fontSize: 16,
        color: "#555",
        lineHeight: 24
    },
    button: {
        backgroundColor: "#000",
        padding: 15,
        borderRadius: 10,
        marginTop: 20,
        alignItems: "center",
    },
    button2: {
        backgroundColor: "#0c4407",
        padding: 15,
        borderRadius: 10,
        marginTop: 20,
        alignItems: "center",
    },
    buttonRemoveFav: {
        backgroundColor: "#cc2e2e",
    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
    buttonText2: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    }
});