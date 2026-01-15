import React, { useEffect, useState } from "react";
import {FlatList, StatusBar, Text, TextInput, View, StyleSheet, Image} from "react-native";

let originalData = [];

export default function App() {
    const [myData, setMyData] = useState([]);
    const [searchText, setSearchText] = useState("");

    useEffect(() => {
        const myurl = "https://c346-onlinecanteenwebservices.onrender.com/menu";

        fetch(myurl)
            .then((response) => response.json())
            .then((myJson) => {
                setMyData(myJson);
                originalData = myJson;
            })
            .catch((err) => console.log("Fetch error:", err));
    }, []);

    const FilterData = (text) => {
        setSearchText(text);

        if (text !== "") {
   x         const t = text.toLowerCase();
            const filtered = originalData.filter((item) =>
                item.item_name.toLowerCase().includes(t)
            );
            setMyData(filtered);
        } else {
            setMyData(originalData);
        }
    };

    const renderItem = ({ item }) => {
        return (
            <View style={styles.card}>
                {item.image_url && (
                    <Image
                        source={{ uri: item.image_url }}
                        style={styles.image}
                        resizeMode="cover"
                    />
                )}

                <View style={styles.content}>
                    <View style={styles.row}>
                        <Text style={styles.title}>{item.item_name}</Text>
                        <Text style={styles.price}>${Number(item.price).toFixed(2)}</Text>
                    </View>

                    <Text style={styles.category}>{item.category}</Text>
                </View>
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <StatusBar />

            <Text style={styles.label}>Search:</Text>
            <TextInput
                style={styles.searchInput}
                value={searchText}
                onChangeText={FilterData}
                placeholder="Search menu item..."
                autoCapitalize="none"
            />

            <FlatList
                data={myData}
                renderItem={renderItem}
                keyExtractor={(item) => item.id.toString()}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 12,
        paddingTop: 40,
    },
    label: {
        fontSize: 16,
        marginBottom: 6,
    },
    searchInput: {
        borderWidth: 1,
        padding: 10,
        borderRadius: 6,
        marginBottom: 12,
    },
    card: {
        borderWidth: 1,
        borderRadius: 10,
        marginBottom: 12,
        overflow: "hidden",
        backgroundColor: "#fff",
    },
    image: {
        width: "100%",
        height: 160,
    },
    content: {
        padding: 12,
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    title: {
        fontSize: 16,
        fontWeight: "600",
    },
    price: {
        fontSize: 16,
        fontWeight: "600",
    },
    category: {
        marginTop: 6,
        opacity: 0.7,
    },
});
