import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { getDBConnection, getCommentsByPost, saveComment } from '../data/local_database';
import { CommentItem } from './CommentItem';

export default function CommentSection ({postId}){
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');

    useEffect(() => { loadComments(); }, []);   
    const loadComments = async () => {
        try {
            const db = await getDBConnection();
            const data = await getCommentsByPost(db, postId);
            setComments(data || []); 
        } catch (error) {
            setComments([]);
        }
    };
    const handleAddComment = async () => {
        if (!newComment.trim()) return;
        const db = await getDBConnection();
        await saveComment(db, postId, newComment);
        setNewComment('');
        loadComments();
    };
    return (
        <View style = {styles.container}>
            {comments.map((item)=> (
                <CommentItem
                key = {item.id.toString()}
                item = {item}
                />
            ))}
            <View style = {styles.inputRow}>
                <TextInput
                    style={styles.input}
                    placeholder="Viết bình luận..."
                    value={newComment}
                    onChangeText={setNewComment}
                />

                <TouchableOpacity onPress={handleAddComment}>
                    <Text style={styles.sendBtn}>Gửi</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
  container: { marginTop: 10, paddingTop: 10, borderTopWidth: 0.5, borderColor: '#ccc' },
  commentText: { fontSize: 13, color: '#444', marginBottom: 3, fontFamily: 'Courier' },
  inputRow: { flexDirection: 'row', marginTop: 5 },
  input: { flex: 1, borderWidth: 1, borderColor: '#ddd', padding: 5, borderRadius: 5, fontSize: 12 },
  sendBtn: { marginLeft: 10, color: 'blue', fontWeight: 'bold', alignSelf: 'center' }
});