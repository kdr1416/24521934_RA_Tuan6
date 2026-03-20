import React, { useState } from 'react';
import { StyleSheet, View, Text, FlatList, Image, TouchableOpacity } from 'react-native';

const POSTS = [
  { id: '1', title: 'Học React Native', content: 'Hướng dẫn sử dụng FlatList căn bản.', image: 'https://picsum.photos/id/1/200/200' },
  { id: '2', title: 'Kinh nghiệm UI/UX', content: 'Làm thế nào để thiết kế một danh sách đẹp?', image: 'https://picsum.photos/id/10/200/200' },
  { id: '3', title: 'Tin tức AI 2026', content: 'Gemini 3 Flash đã ra mắt với tốc độ cực nhanh.', image: 'https://picsum.photos/id/20/200/200' },
  { id: '4', title: 'Lập trình viên và Cà phê', content: 'Tại sao cà phê lại quan trọng đến vậy?', image: 'https://picsum.photos/id/30/200/200' },
];

function PostScreen() {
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

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>New Posts</Text>
      <FlatList
        data={POSTS}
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
});

export default PostScreen;