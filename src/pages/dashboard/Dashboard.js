import React, { useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './dashboard.styles';
import { Grid } from '@material-ui/core';

//component
import Layout from 'components/layout/Layout';

//redux
import { useDispatch, useSelector } from 'react-redux';
import * as AuthActions from 'redux/auth/auth.actions';

//images
import Admin from 'assets/images/admin.png';
import Company from 'assets/images/company_logo.png';
import Access from 'assets/images/access_code.png';
import Feedback from 'assets/images/icon_feedback.png';
import Webinar from 'assets/images/icon_webinars.png';
import Article from 'assets/images/icons_articles.png';
import Videos from 'assets/images/icons_videos.png';

const Dashboard = () => {
  const intl = useIntl();
  const dispatch = useDispatch();

  const overviewDetail = useSelector(state => state?.auth?.overviewList);
  console.log(overviewDetail, 'sddfd');

  const OverviewData = [
    {
      title: intl.formatMessage({ id: 'total_admin' }),
      count: overviewDetail?.admins,
      icon: Admin,
    },
    {
      title: intl.formatMessage({ id: 'total_company' }),
      count: overviewDetail?.companies,
      icon: Company,
    },
    {
      title: intl.formatMessage({ id: 'total_article' }),
      count: overviewDetail?.articles,
      icon: Article,
    },
    {
      title: intl.formatMessage({ id: 'total_video' }),
      count: overviewDetail?.videos,
      icon: Videos,
    },
    {
      title: intl.formatMessage({ id: 'total_webinar' }),
      count: overviewDetail?.webinar,
      icon: Webinar,
    },
    {
      title: intl.formatMessage({ id: 'total_feedback' }),
      count: overviewDetail?.feedbacks,
      icon: Feedback,
    },
  ];

  const AccessCodeData = [
    {
      totalCodes: intl.formatMessage({ id: 'generated_Codes' }),
      CodeCounts: overviewDetail?.accessCodes?.totalAccessCodeGenerated,
      databaseCodes: intl.formatMessage({ id: 'Database_Codes' }),
      databaseCodeCount: overviewDetail?.accessCodes?.totalAccessCodesInDatabase,
      activeAccessCodes: intl.formatMessage({ id: 'active_Codes' }),
      activeCodeCount: overviewDetail?.accessCodes?.activeAccessCodes,
      inactiveAccessCode: intl.formatMessage({ id: 'inactive_Codes' }),
      inactiveCodeCount: overviewDetail?.accessCodes?.inActiveAccessCodes,
      icon: Access,
    },
  ];

  useEffect(() => {
    dispatch(AuthActions.listOverviewRequest());
  }, [dispatch]);

  return (
    <Layout heading={intl.formatMessage({ id: 'dashboard' })}>
      <div style={{ marginTop: '20px' }}>
        <Grid container spacing={2} direction="rows">
          {OverviewData &&
            OverviewData.map(data => {
              return (
                <Grid item lg={3} md={4} sm={6} xs={12}>
                  <S.Card className="one">
                    <div>
                      <S.Title>{data?.title}</S.Title>
                      <S.Count>{data?.count}</S.Count>
                    </div>
                    <S.CardLogo>
                      <img src={data?.icon} width="80" height="80" />
                    </S.CardLogo>
                  </S.Card>
                </Grid>
              );
            })}
        </Grid>
      </div>
      <div style={{ marginTop: '20px' }}>
        <Grid container spacing={2} direction="rows">
          <Grid item lg={6} md={12} sm={12} xs={12}>
            <S.Card className="one">
              <div>
                <S.Title>{AccessCodeData[0]?.totalCodes}</S.Title>
                <S.Counts>{AccessCodeData[0]?.CodeCounts}</S.Counts>
                <S.Title>{AccessCodeData[0]?.databaseCodes}</S.Title>
                <S.Counts>{AccessCodeData[0]?.databaseCodeCount}</S.Counts>
                <S.Title>{AccessCodeData[0]?.activeAccessCodes}</S.Title>
                <S.Counts>{AccessCodeData[0]?.activeCodeCount}</S.Counts>
                <S.Title>{AccessCodeData[0]?.inactiveAccessCode}</S.Title>
                <S.Counts>{AccessCodeData[0]?.inactiveCodeCount}</S.Counts>
              </div>
              <S.CardLogo>
                <img src={AccessCodeData[0]?.icon} width="120" height="120" />
              </S.CardLogo>
            </S.Card>
          </Grid>
        </Grid>
      </div>
    </Layout>
  );
};

export default Dashboard;
