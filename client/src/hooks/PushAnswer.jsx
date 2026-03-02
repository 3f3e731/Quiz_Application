import { postServerData } from '../helper/helper';
import { pushResultAction } from '../redux/result_reducer';
import * as Action from '../redux/result_reducer';

const PushAnswer = (result) => async (dispatch) => {
    try {
        dispatch(pushResultAction(result));
    } catch (err) {
        console.log(err);
    }
};

export const updateResult = (index) => async (dispatch) => {
    try {
        dispatch(Action.updateResultAction(index))
    }
    catch (err) {
        console.log(err);
    }
}
// insert user data
export const usePublishResult = () => {

    return async (resultData) => {

        try {

            console.log("Sending:", resultData);

            const response = await postServerData(
                `${import.meta.env.VITE_SERVER_HOSTNAME}/api/result`,
                resultData
            );

            console.log("Server Response:", response);

        } catch (err) {
            console.log("Publish Error:", err.response?.data || err.message);
        }
    };
};
export default PushAnswer;