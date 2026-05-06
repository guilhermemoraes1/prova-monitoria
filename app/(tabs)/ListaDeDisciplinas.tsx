import { StyleSheet, TouchableOpacity, Text } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import MyScrollView from '@/components/my-scroll-view';
import Disciplina from '@/components/disciplina/Disciplina';
import { useEffect, useState } from 'react';
import { IDisciplina } from '@/interface/IDisciplina';
import DisciplinaModal from '@/components/modal/DisciplinaModal';
import AsyncStorage from '@react-native-async-storage/async-storage';


export default function ListaDeDisciplinas() {
    const [disciplinas, setDisciplinas] = useState<IDisciplina[]>([]);
    const [modalVisible, setModalVisible] = useState<boolean>(false);
    const [disciplinaSelecionada, setDisciplinaSelecionada] = useState<IDisciplina>();
    const [disciplinaEditando, setDisciplinaEditando] = useState<IDisciplina | null>(null);

    useEffect(() => {
        async function getData() {
            try {
                const data = await AsyncStorage.getItem("@App:disciplinas");
                const displinasData = data != null ? JSON.parse(data) : [];
                setDisciplinas(displinasData);
            } catch (error) {
            }
        }

        getData()
    }, [])
    
    const openModal = () => {
        setDisciplinaSelecionada(undefined);
        setModalVisible(true);
    };

    const openEditModal = (selectedBook: IDisciplina) => {
        setDisciplinaSelecionada(selectedBook);
        setModalVisible(true);
    }

    const closeModal = () => {
        setModalVisible(false); 
    };

    const handleEdit = (disciplina: IDisciplina) => {
        setDisciplinaEditando(disciplina);
        setModalVisible(true);
    };

    const onAdd = (nome: string, quantidadeDeAlunos: string, temProva:string, id?: number) => {

        let novasDisciplinas: IDisciplina[];


        const isEdicao = id !== undefined && id > 0;

        if (isEdicao) {
            novasDisciplinas = disciplinas.map((disciplina) =>
            disciplina.id === id
                ? { ...disciplina, nome, quantidadeDeAlunos, temProva }
                : disciplina
            );
        } else {
            const novaDisciplina: IDisciplina = {
            id: Math.random() * 1000,
            nome: nome,
            quantidadeDeAlunos: quantidadeDeAlunos,
            temProva: temProva
            };
            novasDisciplinas = [...disciplinas, novaDisciplina];
        }

        setDisciplinas(novasDisciplinas);
        AsyncStorage.setItem("@App:disciplinas", JSON.stringify(novasDisciplinas));
        setModalVisible(false);
    };

        const onDelete = async (id: number) => {
            const novaListaDisciplina: Array<IDisciplina> = [];

            for (let index = 0; index < disciplinas.length; index++) {
                let disciplina = disciplinas[index];

                if(disciplina.id != id) {
                    novaListaDisciplina.push(disciplina);
                }
            }

            setDisciplinas(novaListaDisciplina);
            try {
                await AsyncStorage.setItem("@App:disciplina", JSON.stringify(novaListaDisciplina));
                setModalVisible(false);
            } catch (e) {}
        }

    return (
        <MyScrollView
            headerBackgroundColor={{ light: '#A1CEDC', dark: '#ID3047' }}>
            <ThemedView style={styles.headerContainer}>
                <TouchableOpacity onPress={() => openModal()}>
                <Text style={styles.headerButton}> Adicionar disciplina </Text>
                </TouchableOpacity>
            </ThemedView>
            <ThemedView style={styles.container}>
            
            {disciplinas.map(disciplina => 
            <TouchableOpacity onPress={() => openEditModal(disciplina)}>
                <Disciplina key={disciplina.id} nome={disciplina.nome} quantidadeDeAlunos={disciplina.quantidadeDeAlunos} temProva={disciplina.temProva} />
            </TouchableOpacity>
            
            )}
            
            </ThemedView>
            
            <DisciplinaModal
                visible={modalVisible}
                onCancel={closeModal}
                onAdd={onAdd}
                onDelete={onDelete}
                disciplina={disciplinaSelecionada}
            />
        </MyScrollView>
    );

}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'gray',
    },
    headerContainer: {
        backgroundColor: 'white',
        alignItems: 'center',   
        justifyContent: 'center'
    },
    headerButton: {
        fontSize: 20,
        paddingHorizontal: 20,
    },
});