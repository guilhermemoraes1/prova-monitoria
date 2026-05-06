import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export type DisciplinaProps = {
    nome: string;
    quantidadeDeAlunos: string;
    temProva: string;
};

export default function Disciplina({ nome, quantidadeDeAlunos, temProva }: DisciplinaProps) {
    return (
        <View style={styles.box}>
            <Text style={styles.field}>Nome: {nome}</Text>
            <Text style={styles.field2}>Quantidade de alunos: {quantidadeDeAlunos}</Text>
            <Text >Tem Prova: {temProva}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    box: {
        backgroundColor: 'white',
        alignItems: 'center',
        padding: 20,
        margin: 20,
        borderRadius: 5,
    },
    field: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    field2: {
        fontSize: 15,
    },
});