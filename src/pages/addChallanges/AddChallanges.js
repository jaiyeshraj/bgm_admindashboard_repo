import React, { useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './addChallanges.styles';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';

//component
import Layout from 'components/layout/Layout';
import { Formik } from 'formik';
import * as Yup from 'yup';
import TranslationMessage from 'configs/translations/TranslationMessage';
import * as AuthActions from 'redux/auth/auth.actions';
import { CHALLENGES } from 'routes/routes';

//Modal
import LoaderModal from 'components/loaderModal/LoaderModal';
import Loader from 'components/loader/Loader';

const AddChallanges = props => {
  const intl = useIntl();
  const dispatch = useDispatch();
  const history = useHistory();

  const loading = useSelector(state => state.auth.loading);

  const editData = props?.location?.state;
  console.log('editData ', editData);

  const getOneChallengeList = useSelector(state => state.auth.getOneChallengeList);
  console.log('getOneChallengeList', getOneChallengeList);

  const initialValues = {
    targetSteps: editData ? editData?.targetSteps : '',
  };

  useEffect(() => {
    dispatch(AuthActions.getOneCompanyRequest());
  }, []);

  const onFormSubmit = (values, { resetForm }) => {
    const formData = new FormData();
    if (!editData) {
      formData.append('type', values.type);
    }
    formData.append('targetSteps', values.targetSteps);

    if (editData) {
      console.log('Edit step 2');
      dispatch(
        AuthActions.editChallengesRequest({
          dataToSave: {
            id: editData?._id,
            data: formData,
          },
          nextFunc: () => {
            history.push({ pathname: CHALLENGES });
          },
        })
      );
    } else {
      dispatch(
        AuthActions.createChallengeRequest({
          dataToSave: {
            formData,
          },
          redirect: () => {
            history.push({ pathname: CHALLENGES });
            resetForm();
          },
        })
      );
    }
  };

  const validationSchema = Yup.object({
    targetSteps: Yup.string()
      .required(intl.formatMessage({ id: 'required_msg' }))
      .test('Is positive?', 'ERROR: The number must be greater than 0!', value => value > 0),
  });

  return (
    <Layout heading={intl.formatMessage({ id: 'challenges' })}>
      <S.FormContainer>
        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onFormSubmit}>
          {({ handleSubmit, handleChange, values, errors }) => (
            <S.Form noValidate autoComplete="off" onSubmit={handleSubmit}>
              <S.EditInputContainer>
                <S.Title>
                  <TranslationMessage id="type" />
                </S.Title>
                <input
                  style={{ borderRadius: '8px', fontSize: '16px', border: '1px solid grey', width: '30%', padding: '12px 12px' }}
                  type="text"
                  name="type"
                  value="Steps"
                />
              </S.EditInputContainer>
              <S.EditInputContainer>
                <S.Title>
                  <TranslationMessage id="target_steps" />
                </S.Title>
                <input
                  style={{ borderRadius: '8px', border: '1px solid grey', width: '30%', padding: '12px 12px', fontSize: '16px' }}
                  type="number"
                  name="targetSteps"
                  // min="0"
                  // oninput="validity.valid||(value='');"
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
              </S.ButtonDiv>
            </S.Form>
          )}
        </Formik>
      </S.FormContainer>
      <LoaderModal show={loading} closeModal={loading === false}>
        <Loader loading={loading} />
      </LoaderModal>
    </Layout>
  );
};

export default AddChallanges;
