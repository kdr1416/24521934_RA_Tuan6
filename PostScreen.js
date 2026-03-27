import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, FlatList, Image, Alert, TextInput, TouchableOpacity } from 'react-native';
import {getPosts, storePosts} from './AsyStorage'

const POSTS = [
  { id: '1', title: 'Học React Native', content: 'Hướng dẫn sử dụng FlatList căn bản.', image: 'https://picsum.photos/id/1/200/200' },
  { id: '2', title: 'Kinh nghiệm UI/UX', content: 'Làm thế nào để thiết kế một danh sách đẹp?', image: 'https://picsum.photos/id/10/200/200' },
  { id: '3', title: 'Tin tức AI 2026', content: 'Gemini 3 Flash đã ra mắt với tốc độ cực nhanh.', image: 'https://picsum.photos/id/20/200/200' },
  { id: '4', title: 'Lập trình viên và Cà phê', content: 'Tại sao cà phê lại quan trọng đến vậy?', image: 'https://picsum.photos/id/30/200/200' },
];
function AddPostComponent({onAddPost}) {
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const handlePress = () => {
    if(newTitle.trim()==="" || newContent === ""){
      Alert.alert("Lỗi", "Vui lòng nhập đủ thông tin!");
      return;
    }
    onAddPost(newTitle, newContent);

    setNewTitle("");
    setNewContent("");
  };
  return (
    <View style={styles.addPostContainer}>
      <Text style={styles.sectionTitle}>Tạo bài viết mới</Text>
      <TextInput
        style={styles.input}
        placeholder="Tiêu đề bài viết..."
        value={newTitle}
        onChangeText={setNewTitle}
      />
      <TextInput
        style={[styles.input, { height: 60 }]}
        placeholder="Bạn đang nghĩ gì?"
        value={newContent}
        onChangeText={setNewContent}
        multiline
      />
      <TouchableOpacity style={styles.addBtn} onPress={handlePress}>
        <Text style={styles.addBtnText}>ĐĂNG BÀI</Text>
      </TouchableOpacity>
    </View>
  );
};
function PostScreen() {
  const [posts, setPosts] = useState([]);
  useEffect(()=> {
    const loadData =  async () => {
      const savedPosts = await getPosts();
      if (savedPosts){
        setPosts(savedPosts);
      } else {
        setPosts(POSTS);
      };
    };
  loadData();
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.postCard}>
      <Image source={{ uri: item.image }} style={styles.postImage} />
      <View style={styles.postContent}>
        <Text style={styles.postTitle}>{item.title}</Text>
        <Text style={styles.postBody} numberOfLines={2}>
          {item.content}
        </Text>
        <TouchableOpacity style={styles.likeBtn}>
          <Text style={styles.likeText}>❤️ Like</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
  
  const onAddPost = async (title, content) => {
    const newPost = {
      id: Math.random().toString(),
      title: title,
      content: content,
      image: `https://picsum.photos/seed/${Math.random()}/200/200`,
    };
    const updatedPost = [newPost, ...posts];
    
    setPosts(updatedPost);
    await storePosts(updatedPost);
  };

  return (
    <View style={styles.container}>
      <AddPostComponent onAddPost={onAddPost} />
      <Text style={styles.headerTitle}>New Posts</Text>
      <FlatList
        data={posts}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listPadding}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    fontFamily: 'Courier',
    textAlign: 'center',
    marginVertical: 20,
  },
  listPadding: { paddingHorizontal: 15, paddingBottom: 20 },
  postCard: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    marginBottom: 15,
    borderWidth: 2,
    borderColor: '#333',
    padding: 10,
  },
  postImage: { width: 80, height: 80, borderWidth: 1, borderColor: '#333' },
  postContent: { flex: 1, marginLeft: 15, justifyContent: 'space-between' },
  postTitle: { fontSize: 18, fontWeight: 'bold', fontFamily: 'Courier' },
  postBody: { fontSize: 14, color: '#666', fontFamily: 'Courier' },
  likeBtn: { alignSelf: 'flex-start', marginTop: 5 },
  likeText: { fontWeight: 'bold', fontSize: 12, fontFamily: 'Courier' },
  //AddNewPost
  addPostContainer: {
    padding: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 2,
    borderColor: '#333',
  },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', fontFamily: 'Courier', marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    marginBottom: 10,
    fontFamily: 'Courier',
    backgroundColor: '#fafafa',
  },
  addBtn: { backgroundColor: '#333', padding: 10, alignItems: 'center' },
  addBtnText: { color: '#fff', fontWeight: 'bold', fontFamily: 'Courier' },
});

export default PostScreen;