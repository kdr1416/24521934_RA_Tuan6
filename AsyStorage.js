import AsyncStorage from '@react-native-async-storage/async-storage';

export const storePosts = async (value) => {
    try{
        const jsonValue = JSON.stringify(value);
        await AsyncStorage.setItem("@storage_posts", jsonValue);
    } catch (e){
        console.error("Lỗi lưu dữ liệu", e);
    }
};

export const getPosts = async () => {
    try {
        const jsonValue = await AsyncStorage.getItem("@storage_posts");
        return jsonValue !=null ? JSON.parse(jsonValue) : null;
    }catch(e) {
        console.error("Lỗi lưu dữ liệu", e);
    }
};

