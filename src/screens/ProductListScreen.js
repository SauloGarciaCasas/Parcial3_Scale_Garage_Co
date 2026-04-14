import {View, Text, StyleSheet, FlatList} from "react-native";
import ProductCard from "../components/ProductCard";

export default function ProductListScreen({navigation} ) {
    const products = [
        {
            id: "1",
            name: "Ferrari F40 LM",
            image: require("../../assets/auto1.png"),
            price: 499,
            description: "Ferrari F40 LM modelo 1989 en buen estado",
        },
        {
            id: "2",
            name: "Porsche 911 GT3 RS",
            price: 899, 
            image: require("../../assets/auto2.png"),
            description: "Porsche 911 GT3 RS modelo 2023 en buen estado",
        },
        {
            id: "3",
            name: "Lamborghini Aventador SVJ", 
            price: 350, 
            image: require("../../assets/auto3.png"), 
            description: "Lamborghini Aventador SVJ modelo 2019 en buen estado",
        },
        {
            id: "4", 
            name: "Ford GT40", 
            price: 1200,
            image: require("../../assets/auto4.png"),
            description: "Ford GT40 modelo 1968 en buen estado",
        },
    ];
    return(
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center"}}>
            <Text style={{fontSize: 22, fontWeight: "900", height: 50, marginTop: 20}}>Catálogo de Productos</Text>
            <FlatList
                data={products}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <ProductCard
                        name={item.name}
                        price={item.price}
                        image={item.image}
                        description={item.description}
                        navigation={navigation}
                    />
                )}
                contentContainerStyle={styles.listContainer}
                shows VerticalScrollIndicator={false}
            />
        </View>
    );
    
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f5f5f5",
        paddingHorizontal: 16,
        paddingTop: 20,
    },
    
    title: {
        fontSize: 26,
        fontWeight: "700",
        color: "#111",
        marginBottom: 18,
    },

    listContainer: {
        paddingBottom: 20,
    }
});

