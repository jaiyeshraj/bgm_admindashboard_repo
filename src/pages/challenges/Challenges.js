import React, { useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './challenges.styles';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';

//component
import Layout from 'components/layout/Layout';
import * as AuthActions from 'redux/auth/auth.actions';
import { AiOutlineEdit } from 'react-icons/ai';

//ROUTES
import { ADD_CHALLENGES } from '../../routes/routes';

const Challenges = () => {
  const intl = useIntl();
  const history = useHistory();
  const dispatch = useDispatch();

  const getListChallenge = useSelector(state => state.auth.getListChallenge);
  console.log('getListChallenge', getListChallenge);

  const names = ['Challenge Type', 'Target Step', 'Actions'];

  const editChallenge = editData => {
    history.push({ pathname: ADD_CHALLENGES, state: editData });
  };

  useEffect(() => {
    dispatch(AuthActions.listChallengesRequest());
  }, []);

  return (
    <Layout heading={intl.formatMessage({ id: 'challenges' })}>
      <S.buttonContainer>
        <S.button onClick={() => history.push(ADD_CHALLENGES)}>Add Challenges</S.button>
      </S.buttonContainer>
      <S.table className="table">
        <thead className="table-th">
          <S.tr>
            {names.map(chlg => (
              <S.th>{chlg}</S.th>
            ))}
          </S.tr>
        </thead>

        <tbody className="table-body">
          <S.tr>
            <S.td>{getListChallenge.type}</S.td>
            <S.td>{getListChallenge.targetSteps}</S.td>

            <S.td>
              <S.ActionDiv>
                <AiOutlineEdit style={{ marginRight: '16px' }} size={18} color={'#2196f3'} onClick={() => editChallenge(getListChallenge._id)} />
              </S.ActionDiv>
            </S.td>
          </S.tr>
        </tbody>
      </S.table>
    </Layout>
  );
};

export default Challenges;
