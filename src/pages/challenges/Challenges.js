import React, { useState, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './challenges.styles';
import { useDispatch } from 'react-redux';

//component
import Layout from 'components/layout/Layout';
import { Formik } from 'formik';
import * as Yup from 'yup';
import TranslationMessage from 'configs/translations/TranslationMessage';
import * as AuthActions from 'redux/auth/auth.actions';

const Challenges = () => {
  const intl = useIntl();
  const dispatch = useDispatch();

  const onFormSubmit = (values, { resetForm }) => {
    const formData = new FormData();
    formData.append('type', values.type);
    formData.append('targetSteps', values.targetSteps);

    dispatch(
      AuthActions.createChallengeRequest({
        formData,
      })
    );
    resetForm();
  };

  const initialValues = {
    type: '',
    targetSteps: '',
  };

  const validationSchema = Yup.object({
    type: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    targetSteps: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
  });

  return (
    <Layout heading={intl.formatMessage({ id: 'challenges' })}>
      <S.Heading>
        <TranslationMessage id="challenges" />
      </S.Heading>

      <S.FormContainer>
        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onFormSubmit}>
          {({ handleSubmit, handleChange, values, errors }) => (
            <S.Form noValidate autoComplete="off" onSubmit={handleSubmit}>
              <S.EditInputContainer>
                <S.Title>
                  <TranslationMessage id="type" />
                </S.Title>
                <input
                  style={{ borderRadius: '8px', border: '1px solid grey', width: '30%', padding: '12px 12px' }}
                  type="text"
                  name="type"
                  value={values.type}
                  error={errors.type}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'ph.type' })}
                />
                <S.ErrorMessage>{errors.type}</S.ErrorMessage>
              </S.EditInputContainer>
              <S.EditInputContainer>
                <S.Title>
                  <TranslationMessage id="target_steps" />
                </S.Title>
                <input
                  style={{ borderRadius: '8px', border: '1px solid grey', width: '30%', padding: '12px 12px' }}
                  type="number"
                  name="targetSteps"
                  value={values.targetSteps}
                  error={errors.targetSteps}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'ph.targetsteps' })}
                />
                <S.ErrorMessage>{errors.targetSteps}</S.ErrorMessage>
              </S.EditInputContainer>
              <S.ButtonDiv>
                <S.Button type="submit">
                  <TranslationMessage id="button.save" />
                </S.Button>
                <S.Button type="submit">
                  <TranslationMessage id="button.edit" />
                </S.Button>
              </S.ButtonDiv>
            </S.Form>
          )}
        </Formik>
      </S.FormContainer>
    </Layout>
  );
};

export default Challenges;
