import {View, Text, Button, Image, ScrollView, TouchableOpacity, StyleSheet} from "react-native";

export default function HomeScreen ({navigation}){
    return(
        <ScrollView style={StyleSheet.container}>
            <Image source={require("../../assets/logo.png")} style={styles.logo}/>
            <Image source={require("../../assets/banner.png")} style={styles.banner}/>
            <Text style={styles.sectionTitle}>
                Productos destacados
            </Text>
            <View style={styles.productsPreview}>
                <View style={styles.productCard}>
                    <Image source={require("../../assets/auto1.png")} style={styles.imagen}/>
                </View>
                <View style={styles.productCard}>
                    <Image source={require("../../assets/auto4.png")} style={styles.imagen}/>
                </View>
            </View>
            
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("ProductList")}>
                <Text>Ver Catalogo</Text>
            </TouchableOpacity>
            <Image source={require("../../assets/banner2.png")} style={styles.banner2}/>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {flex: 1, backgroundColor: "#fafeff"},
    logo: {width: 120, height: 120, alignSelf: "center", marginTop: 20, resizeMode: 'contain'},
    banner: {width: "90%", height: 180, alignSelf: "center", borderRadius: 12, marginTop: 20},
    sectionTitle: {fontSize: 22, fontWeight: "bold", marginLeft: 20, marginTop: 30, textAlign: "center"},
    productsPreview: {flexDirection: "row", justifyContent: "space-around", marginTop: 20},
    productCard: {width: 120, height: 120, backgroundColor: "#d37676", borderRadius: 10, justifyContent: "center", alignItems: "center", elevation: 3},
    button: {backgroundColor: "#cca9a9", alignItems: "center", borderRadius: 12, height: 60, justifyContent: "center", width: 350, alignSelf: "center", marginTop: 20},
    banner2: {width: "90%", height: 180, alignSelf: "center", borderRadius: 12, marginTop: 30},
    imagen: {width: "100%", height: 120, alignSelf: "center", borderRadius: 12, marginTop: 0},
})