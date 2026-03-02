import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import * as Action from "../redux/question_reducer";
import { getServerData } from "../helper/helper";

const apiUrl = import.meta.env.VITE_SERVER_HOSTNAME;

export const useFetchQuestion = () => {

    const dispatch = useDispatch();

    const [getData, setGetData] = useState({
        isLoading: false,
        apiData: [],
        serverError: null
    });

    useEffect(() => {

        setGetData(prev => ({ ...prev, isLoading: true }));

        (async () => {
            try {

                const data = await getServerData(`${apiUrl}/api/questions`);

                console.log("API DATA:", data);

                if (data.length > 0) {

                    const questions = data.map(q => ({
                        id: q.id,
                        questions: q.questions,
                        options: q.options
                    }));

                    const answers = data.map(q => q.answers);

                    dispatch(Action.startExamAction({
                        questions,
                        answers
                    }));

                    setGetData({
                        isLoading: false,
                        apiData: data,
                        serverError: null
                    });

                } else {
                    throw new Error("No Questions Available");
                }

            } catch (err) {

                setGetData({
                    isLoading: false,
                    apiData: [],
                    serverError: err?.message || "Something went wrong"
                });
            }

        })();

    }, [dispatch]);

    return [getData];
};


/* Move Next */
export const MoveNextQuestion = () => async (dispatch) => {
    try {
        await new Promise(res => setTimeout(res, 600));
        dispatch(Action.moveNextAction());
    } catch (err) {
        console.log(err);
    }
};


/* Move Previous */
export const MovePrevQuestion = () => async (dispatch) => {
    try {
        dispatch(Action.movePrevAction());
    } catch (err) {
        console.log(err);
    }
};