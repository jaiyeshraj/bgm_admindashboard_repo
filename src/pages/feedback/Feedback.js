import React, { useState, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './feedback.styles';
import { useHistory } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Grid, Modal } from '@material-ui/core';
import { Formik } from 'formik';
import * as Yup from 'yup';

//component
import Layout from 'components/layout/Layout';
import TranslationMessage from 'configs/translations/TranslationMessage';
import TextArea from 'components/formComponents/textArea/TextArea';
import * as AuthActions from 'redux/auth/auth.actions';

// icons
import { BsFillReplyFill } from 'react-icons/bs';
import { AiOutlineClose } from 'react-icons/ai';

const Feedback = () => {
  const intl = useIntl();
  const dispatch = useDispatch();
  const initialValues = { message: '' };
  const [open, setOpen] = useState(false);
  const handleClose = () => setOpen(false);

  const allReportList = useSelector(state => state.auth.allReportList);
  console.log(allReportList, 'allReportList');

  useEffect(() => {
    dispatch(AuthActions.getAllReportRequest());
  }, []);

  const validationSchema = Yup.object().shape({
    message: Yup.string().test('empty-check', intl.formatMessage({ id: 'empty_spaces' }), msg => msg && msg.trim().length !== 0),
  });

  const onFormSubmit = _values => {};
  const replyFeedback = _val => {
    setOpen(true);
  };

  return (
    <Layout heading={intl.formatMessage({ id: 'feedback' })}>
      <S.FeedbackContainer>
        <Grid container spacing={3} direction="rows">
          <Grid item lg={4} md={6} sm={6} xs={12}>
            <S.FeedbackCard>
              <S.FeedbackReply>
                {allReportList?.map(dt => (
                  <S.FeedbackUserName>{dt.senderCompany}</S.FeedbackUserName>
                ))}
                {/* <S.FeedbackUserName>XYZ</S.FeedbackUserName> */}
                <S.ReplyButton onClick={() => replyFeedback()}>
                  <BsFillReplyFill />
                  <TranslationMessage id="reply" />
                </S.ReplyButton>
              </S.FeedbackReply>
              {allReportList?.map(dt => (
                <S.FeedbackUserEmail>{dt.email}</S.FeedbackUserEmail>
              ))}
              <S.FeedbackUserText>adcghghgegda</S.FeedbackUserText>
            </S.FeedbackCard>
          </Grid>
        </Grid>
      </S.FeedbackContainer>

      <Modal open={open}>
        <S.ModalContainer>
          <S.InnerContainer>
            <S.PopupHeading>
              <TranslationMessage id="reply_feedback" />
            </S.PopupHeading>
            <S.Close onClick={handleClose}>
              <AiOutlineClose color="red" />
            </S.Close>
          </S.InnerContainer>
          <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onFormSubmit}>
            {({ handleSubmit, handleChange, values, errors }) => (
              <form noValidate autoComplete="off" onSubmit={handleSubmit}>
                <TextArea
                  placeholder={intl.formatMessage({
                    id: 'message',
                  })}
                  name="message"
                  value={values.message}
                  error={errors.message}
                  onChange={handleChange}
                />
                <S.ButtonDiv>
                  <S.SendBtn type="submit">
                    <TranslationMessage id="send" />
                  </S.SendBtn>
                </S.ButtonDiv>
              </form>
            )}
          </Formik>
        </S.ModalContainer>
      </Modal>
    </Layout>
  );
};

export default Feedback;
