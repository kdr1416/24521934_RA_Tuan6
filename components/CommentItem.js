import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export function CommentItem({item}) {
    return (
        <View style={styles.commentContainer}>
            <View style={styles.avatarMini}/>
            <View style={styles.textContainer}>
                <Text style={styles.commentContent}>{item.content}</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
  commentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
    backgroundColor: '#f9f9f9',
    padding: 8,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#333',
  },
  avatarMini: {
    width: 20,
    height: 20,
    backgroundColor: '#ccc',
    borderRadius: 10,
    marginRight: 8,
  },
  textContainer: {
    flex: 1,
  },
  commentContent: {
    fontSize: 13,
    fontFamily: 'Courier', // Giữ style giống các màn hình khác
    color: '#333',
  },
  deleteText: {
    color: 'red',
    fontSize: 10,
    marginLeft: 5,
    fontWeight: 'bold'
  }
});