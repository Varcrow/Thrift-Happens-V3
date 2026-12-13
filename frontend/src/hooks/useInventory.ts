import { useState } from "react";
import { type ChangeEvent, type SubmitEvent } from "react";
import type { ClothingProduct } from "../data/data";
import useProducts from "./useProducts";
import axios from "axios";
import getAuthHeader from "../utils/getAuthHeaders";

export default function useInventory() {
    const { products, getProductsFromDB } = useProducts();
    const [responseMessage, setResponseMessage] = useState<string>("");
    const [clothesArticle, setClothesArticle] = useState<ClothingProduct>({
        id: -1,
        name: "",
        image: "",
        fit: "men",
        category: "t-shirt",
        size: "M",
        color: "",
        description: "",
        price: 0,
        quantity: 0,
        itemQuantity: 0,
    });

    function handleOnChange(
        e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
    ) {
        const { name, value } = e.target;
        const numericFields = ["id", "price", "quantity", "itemQuantity"];

        setClothesArticle((prevArticle) => ({
            ...prevArticle,
            [name]: numericFields.includes(name) ? Number(value) : value,
        }));
    }

    async function handleOnSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        if (clothesArticle.id === -1) {
            try {
                await axios
                    .post("http://localhost:3000/data", {
                        ...clothesArticle,
                        id: parseInt((Math.random() * 100000 + 50).toFixed(2)),
                    }, getAuthHeader())
                    .then((response) => setResponseMessage(response.data.message));
            } catch (error) {
                console.log(error);
                setResponseMessage("Unable to save the article.");
                return;
            }
        } else {
            try {
                await axios
                    .patch(`http://localhost:3000/data/${clothesArticle.id}`, {
                        clothesArticle,
                    }, getAuthHeader())
                    .then((response) => setResponseMessage(response.data.message));
            } catch (error) {
                console.log(error);
                setResponseMessage("Unable to save the article.");
                return;
            }
        }
        setClothesArticle({
            id: -1,
            name: "",
            image: "",
            fit: "men",
            category: "t-shirt",
            size: "M",
            color: "",
            description: "",
            price: 0,
            quantity: 0,
            itemQuantity: 0,
        });
        await getProductsFromDB();
    }

    async function handleDeleteClothesItem(id: number) {
        try {
            await axios
                .delete(`http://localhost:3000/data/${id}`, getAuthHeader())
                .then((response) => setResponseMessage(response.data.message))
                .then(() => getProductsFromDB());
        } catch (error) {
            console.log(error);
        }
    }

    function handleEditClothesItem(id: number) {
        const articleToEdit = products.find((item) => item.id === id);
        if (!articleToEdit) return;
        setClothesArticle({ ...articleToEdit });
    }

    return {
        products, clothesArticle, responseMessage, getProductsFromDB,
        handleOnChange, handleOnSubmit,
        handleDeleteClothesItem, handleEditClothesItem
    };
}
