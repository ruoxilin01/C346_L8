import React, {useState} from 'react';
import {ScrollView, View, Text, TouchableOpacity, Image, Alert, StyleSheet} from 'react-native';
import {Picker} from '@react-native-picker/picker';

const QuizQuestion = ({question, children, backgroundColor}) => {
    return (
        <View style={[styles.questionContainer, {backgroundColor}]}>
            <Text style={styles.questionText}>{question}</Text>
            {children}
        </View>
    );
};

const QuizApp = () => {
    const [answers, setAnswers] = useState({
        q1: '',
        q2: '',
        q3: ''
    });

    const correctAnswers = {
        q1: 'Fox',
        q2: 'Red Panda',
        q3: 'Dog'
    };

    const quizData = [
        {
            id: 'q1',
            question: '1. What is this animal?',
            image: 'https://images.unsplash.com/photo-1474511320723-9a56873867b5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1172',
            backgroundColor: '#FC6E1C',
            options: [
                {label: 'Please select an answer', value: ''},
                {label: 'Fox', value: 'Fox'},
                {label: 'Panda', value: 'Panda'},
                {label: 'Wolf', value: 'Wolf'}
            ]
        },
        {
            id: 'q2',
            question: '2. What is this animal?',
            image: 'https://static.wikia.nocookie.net/creatures-of-the-world/images/1/13/Red-panda.jpg/revision/latest?cb=20160613212650',
            backgroundColor: '#FC471C',
            options: [
                {label: 'Please select an answer', value: ''},
                {label: 'Red Panda', value: 'Red Panda'},
                {label: 'Raccoon', value: 'Raccoon'},
                {label: 'Lemur', value: 'Lemur'}
            ]
        },
        {
            id: 'q3',
            question: '3. What is this animal?',
            image: 'https://plus.unsplash.com/premium_photo-1669769591345-b1dc7f2d2bde?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687',
            backgroundColor: 'lightgray',
            options: [
                {label: 'Please select an answer', value: ''},
                {label: 'Dog', value: 'Dog'},
                {label: 'Fox', value: 'Fox'},
                {label: 'Coyote', value: 'Coyote'}
            ]
        }
    ];

    const handleAnswerChange = (questionId, value) => {
        setAnswers(prev => ({
            ...prev,
            [questionId]: value
        }));
    };

    const submit = () => {
        const allAnswered = Object.values(answers).every(answer => answer !== '');

        if (!allAnswered) {
            Alert.alert('Incomplete Quiz', 'Please answer all questions before submitting!');
            return;
        }

        let score = 0;
        const totalQuestions = quizData.length;

        quizData.forEach(question => {
            if (answers[question.id] === correctAnswers[question.id]) {
                score++;
            }
        });

        const percentage = Math.round((score / totalQuestions) * 100);

        let message;
        let title;

        if (score === totalQuestions) {
            title = '🎉 Excellent!';
            message = 'Perfect score!';
        } else if (score >= 2) {
            title = '👍 Good Job!';
            message = 'Well done!';
        } else if (score >= 1) {
            title = 'Keep Trying!';
            message = 'You got one right! Study a bit more and try again.';
        } else {
            title = 'Try Again!';
            message = 'Don\'t give up! Review the animals and try the quiz again.';
        }

        Alert.alert(
            title,
            `You scored ${score}/${totalQuestions} (${percentage}%)\n\n${message}`,
            [{text: 'OK', style: 'default'}]
        );
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={{paddingBottom: 30}}>
            <Text style={styles.title}>Animal Quiz</Text>

            {quizData.map((item) => (
                <QuizQuestion key={item.id}
                              question={item.question}
                              backgroundColor={item.backgroundColor}>
                    <Image
                        source={{uri: item.image}}
                        style={styles.image}
                        resizeMode="cover"
                    />
                    <Picker
                        selectedValue={answers[item.id]}
                        onValueChange={(value) => handleAnswerChange(item.id, value)}
                        style={styles.picker}
                    >
                        {item.options.map((option, index) => (
                            <Picker.Item
                                key={index}
                                label={option.label}
                                value={option.value}
                            />
                        ))}
                    </Picker>
                </QuizQuestion>
            ))}

            <TouchableOpacity
                style={styles.submitButton}
                onPress={submit}
            >
                <Text style={styles.submitText}>SUBMIT ANSWERS</Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5fcff',
        paddingHorizontal: 16,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        marginVertical: 20,
        color: '#333',
    },
    questionContainer: {
        marginVertical: 15,
        padding: 15,
        borderRadius: 20,
        borderWidth: 1,
    },
    questionText: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 10,
        color: '#444',
    },
    picker: {
        backgroundColor: 'white',
        marginVertical: 5,
    },
    image: {
        width: '100%',
        height: 200,
        borderRadius: 8,
        marginVertical: 10,
    },
    submitButton: {
        margin: 20,
        backgroundColor: '#0099AA',
        height: 50,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    submitText: {
        fontSize: 25,
        fontWeight: 'bold',
        color: 'white',
    }
});

export default QuizApp;