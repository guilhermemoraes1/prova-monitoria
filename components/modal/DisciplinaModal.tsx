import React, { useEffect } from 'react';
import { Text, View, StyleSheet, TouchableOpacity, Modal, TextInput } from 'react-native';
import { useState } from 'react';
import { IDisciplina } from '@/interface/IDisciplina';

export type DisciplinaModalProps = {
    visible: boolean;
    onAdd: (nome: string, quantidade: string, temProva: string, id?: number) => void;
    onCancel: () => void;   
    onDelete: (id: number) => void;
    disciplina?: IDisciplina;
};

export default function BookModal({ visible, onAdd, onCancel, onDelete, disciplina }: DisciplinaModalProps) { 

    const [nome, setNome] = useState('');
    const [quantidadeDeAlunos, setQuantidadeDeAlunos] = useState('');
    const [temProva, setTemProva] = useState('');

    const [id, setId] = useState(0);

    useEffect(() => {
        if(disciplina){
            setNome(disciplina.nome);
            setQuantidadeDeAlunos(disciplina.quantidadeDeAlunos);
            setTemProva(disciplina.temProva);
            setId(disciplina.id);
        } else {
            setNome('');
            setQuantidadeDeAlunos('');
            setTemProva('');
            setId(0);
        }
    }, [disciplina])

    return (
        <Modal visible={visible} animationType="fade" transparent={true} >
            <View style={styles.container}>
                <TextInput
                    style={styles.input}
                    placeholder='Nome'
                    value={nome}
                    onChangeText={text => setNome(text)}
                    autoFocus
                />
                <TextInput
                    style={styles.input}
                    value={quantidadeDeAlunos}
                    onChangeText={text => setQuantidadeDeAlunos(text)}
                    placeholder='quantidadeDeAlunos'
                />
                <TextInput
                    style={styles.input}
                    value={temProva}
                    onChangeText={text => setTemProva(text)}
                    placeholder='Publisher'
                />

                
                <TouchableOpacity style={styles.buttonAdd} onPress={() => onAdd(nome, quantidadeDeAlunos, temProva, id > 0 ? id : undefined)}>
                    <Text>{id > 0 ? 'Salvar Edição' : 'Adicionar'}</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.buttonCancel} onPress={onCancel}>
                    <Text>Cancel</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.buttonDelete} onPress={() => onDelete(id)} disabled={id <= 0}>
                    <Text>Delete</Text>
                </TouchableOpacity>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)'
    },
    input: {
        width: '80%',
        padding: 10,
        margin: 10,
        backgroundColor: 'white',
        borderRadius: 5
    },
    buttonAdd: {
        padding: 10,
        margin: 10,
        backgroundColor: '#90EE90',
        borderRadius: 5
    },
    buttonCancel: {
        padding: 10,
        margin: 10,
        backgroundColor: '#FFB347',
        borderRadius: 5
    },
    buttonDelete: {
        padding: 10,
        margin: 10,
        backgroundColor: '#FF7F7F',
        borderRadius: 5
    },
    buttonEdit: {
        padding: 10,
        margin: 10,
        backgroundColor: '#FBF',
        borderRadius: 5
    }
});